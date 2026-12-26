/**
 * API client connecting the React frontend to the FastAPI ML backend.
 * If the backend isn't running, callers gracefully fall back to samplePredictor.js.
 */

export const API_BASE_URL = (
  import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'
).replace(/\/$/, '');

const REQUEST_TIMEOUT_MS = 6000;

async function fetchWithTimeout(url, options = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchModelInfo() {
  try {
    const res = await fetchWithTimeout(`${API_BASE_URL}/api/v1/model-info`);
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function predictWithApi(inputs) {
  const payload = {
    studyHours: Number(inputs.studyHours),
    attendance: Number(inputs.attendance),
    previousScore: Number(inputs.previousScore),
    practiceTestScore: Number(inputs.practiceTestScore),
  };

  try {
    const res = await fetchWithTimeout(`${API_BASE_URL}/api/v1/predict`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const body = await res.json().catch(() => null);
      const detail = Array.isArray(body?.detail)
        ? body.detail[0]?.msg || 'Invalid input values.'
        : body?.detail || `Backend returned HTTP ${res.status}.`;
      return { ok: false, error: detail, status: res.status };
    }

    const data = await res.json();
    return { ok: true, data };
  } catch (err) {
    const message =
      err?.name === 'AbortError'
        ? 'Backend request timed out.'
        : 'Backend API is offline.';
    return { ok: false, error: message, offline: true };
  }
}
