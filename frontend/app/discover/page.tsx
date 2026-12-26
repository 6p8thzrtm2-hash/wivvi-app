"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import AppShell from "../../components/AppShell";
import { ApiError, disconnect, discover, getStatus, SESSION_ERRORS } from "../../lib/api";
import { emptyDiscoveryResponse, findLocalNode, mergeDiscoveryResponse, seedDiscoveryResponse } from "../../lib/knowledgeGraph";
import type { ConnectionStatus, DiscoveryResponse, DiscoveryStats, ProgressEvent } from "../../lib/types";

export default function Discover() {
  const [status, setStatus] = useState<ConnectionStatus | null>(null);
  const [statusError, setStatusError] = useState<string | null>(null);
  const [result, setResult] = useState<DiscoveryResponse>(() => seedDiscoveryResponse());
  const [query, setQuery] = useState("");
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState<ProgressEvent[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [lastRun, setLastRun] = useState<{ stats: DiscoveryStats; warnings: string[]; message: string | null } | null>(null);
  const [sessionNotice, setSessionNotice] = useState<string | null>(null);
  const [focusRequest, setFocusRequest] = useState<{ id: string; token: number } | null>(null);
  const [graphEpoch, setGraphEpoch] = useState(0);
  const abortRef = useRef<AbortController | null>(null);

  // The free Render server sleeps when idle and can take a minute or more to
  // wake. The first request may time out at Netlify while it starts, so keep
  // asking (about 3 minutes in all) before saying the server can't be reached.
  const refreshStatus = useCallback(async (attempts = 1) => {
    setStatusError(null);
    for (let attempt = 1; attempt <= attempts; attempt++) {
      try {
        const next = await getStatus();
        if (next.session_expired) setSessionNotice("Your session expired. Reconnect to continue.");
        setStatus(next);
        return;
      } catch (err) {
        const retryable = !(err instanceof ApiError) || err.retryable || err.status === 0 || err.status >= 500;
        if (attempt === attempts || !retryable) {
          setStatusError(err instanceof ApiError ? err.message : "Could not reach the Ripple server.");
          return;
        }
        await new Promise((resolve) => window.setTimeout(resolve, 6000));
      }
    }
  }, []);

  useEffect(() => { void refreshStatus(18); }, [refreshStatus]);
  // A question typed on the welcome screen arrives as ?q=… and is placed in the search bar.
  useEffect(() => {
    const incoming = new URLSearchParams(window.location.search).get("q")?.trim();
    if (!incoming) return;
    setQuery(incoming.slice(0, 500));
    window.setTimeout(() => document.getElementById("ripple-search")?.focus(), 300);
  }, []);
  useEffect(() => () => abortRef.current?.abort(), []);

  async function runLiveSearch(text: string) {
    if (running || !status?.ai.ready || !(status.connected || (status.shared?.available && status.shared.remaining_today > 0))) return;
    const event = text.trim();
    if (event.length < 3) return;
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setQuery(event);
    setRunning(true);
    setError(null);
    setProgress([]);
    setLastRun(null);
    try {
      const data = await discover(event, (item) => setProgress((current) => [...current, item]), controller.signal);
      const merged = mergeDiscoveryResponse(result, data);
      setResult(merged);
      setLastRun({ stats: data.stats, warnings: data.warnings, message: data.message ?? null });
      if (!status?.connected) void refreshStatus(); // update today's free searches left
      const focus = findLocalNode(merged.graph.nodes, data.event.origin_label) ?? findLocalNode(merged.graph.nodes, event);
      if (focus) setFocusRequest({ id: focus.id, token: Date.now() });
    } catch (err) {
      if ((err as Error).name === "AbortError") return;
      const apiError = err instanceof ApiError ? err : new ApiError("Discovery failed.", "unknown", 0, true);
      if (SESSION_ERRORS.has(apiError.code)) {
        setSessionNotice(apiError.message);
        setStatus((current) => current ? { ...current, connected: false } : current);
      } else {
        setError(apiError.message);
        if (apiError.code.startsWith("shared_quota")) void refreshStatus();
      }
    } finally {
      setRunning(false);
      abortRef.current = null;
    }
  }

  /** Replaces the whole graph (empty canvas or the sample) and resets the workspace. */
  function replaceGraph(next: DiscoveryResponse) {
    abortRef.current?.abort();
    setResult(next);
    setLastRun(null);
    setProgress([]);
    setError(null);
    setQuery("");
    setFocusRequest(null);
    setGraphEpoch((epoch) => epoch + 1);
  }

  const liveDiscoveryProblem = useMemo(() => {
    if (statusError) return "The search server isn't answering right now. Please refresh the page in a minute or two to try again.";
    if (!status) return "Checking live discovery availability…";
    if (!status.connected) {
      if (status.shared?.available && status.shared.remaining_today > 0) return null;
      if (status.shared?.available) return "You've used today's free searches. They reset at midnight Pacific time, or connect your own free SerpApi key.";
      return sessionNotice ?? "Connect SerpApi to enable live discovery.";
    }
    if (!status.ai.ready) return "Gemini is currently required for live discovery. Local exploration remains available.";
    return null;
  }, [sessionNotice, status, statusError]);

  return (
    <AppShell
      status={status}
      statusFailed={statusError !== null}
      result={result}
      query={query}
      running={running}
      progress={progress}
      lastRun={lastRun}
      graphEpoch={graphEpoch}
      onNewGraph={() => replaceGraph(emptyDiscoveryResponse())}
      onLoadSample={() => replaceGraph(seedDiscoveryResponse())}
      error={error}
      liveDiscoveryProblem={liveDiscoveryProblem}
      focusRequest={focusRequest}
      onLocalFocus={(id, label) => { setQuery(label); setError(null); setFocusRequest({ id, token: Date.now() }); }}
      onLiveSearch={runLiveSearch}
      onCancel={() => abortRef.current?.abort()}
      onStatusChange={(next) => { setStatus(next); setSessionNotice(null); }}
      onDisconnect={async () => {
        try { setStatus(await disconnect()); }
        catch { await refreshStatus(); }
        setSessionNotice(null);
      }}
    />
  );
}
