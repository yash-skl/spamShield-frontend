import { useState } from 'react';

const SpamChecker = () => {
  const [text, setText] = useState('');
  const [isChecking, setIsChecking] = useState(false);
  const [result, setResult] = useState(null);

  const handleCheck = async () => {
    if (!text.trim()) return;
    setIsChecking(true);
    setResult(null);

    try {
      const res = await fetch('https://spamshield-backend.onrender.com/api/spamcheck', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email: text, options: 'short' })
      });

      if (!res.ok) {
        throw new Error(`API error ${res.status}`);
      }

      const data = await res.json();
      // Try to parse a numeric score if present (Postmark style)
      let numericScore = null;
      if (data && typeof data.score !== 'undefined' && data.score !== null) {
        numericScore = Number(data.score);
      } else if (typeof data?.isValid !== 'undefined') {
        // Fallback for RapidAPI (no score) → map to a synthetic score
        // valid => 0 (good), invalid/spam => 7 (bad)
        numericScore = data.isValid ? 0 : 7;
      }

      const suggestions = [];
      if (numericScore === null) {
        suggestions.push('Unable to compute score from response.');
      } else {
        if (numericScore >= 5) suggestions.push('High spam score: simplify content and remove promotional language.');
        if (numericScore >= 3) suggestions.push('Reduce links and avoid all-caps or excessive punctuation.');
      }
      if (data && typeof data === 'object') {
        const raw = JSON.stringify(data);
        if (/url|link|http/i.test(raw)) suggestions.push('Limit number of links and use trustworthy domains.');
        if (/html|mime/i.test(raw)) suggestions.push('Send simple text or well-structured HTML only.');
      }
      if (suggestions.length === 0) suggestions.push('Looks good. Low spam score.');

      const report = data?.report || (typeof data === 'object' ? JSON.stringify(data, null, 2) : String(data));

      setResult({ score: numericScore, report, suggestions });
    } catch (e) {
      setResult({
        score: null,
        report: `Failed to check spam score. ${e?.message || ''}`,
        suggestions: ['Please try again later.']
      });
    } finally {
      setIsChecking(false);
    }
  };

  const handleClear = () => {
    setText('');
    setResult(null);
  };

  return (
    <div className="min-h-[60vh] py-10 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Spam Shield</h1>
          <p className="text-gray-600">Paste email content below and run a quick spam check.</p>
        </div>

        <div className="bg-white rounded-xl shadow p-5">
          <label htmlFor="spam-text" className="block text-sm font-medium text-gray-700 mb-2">
            Email Content
          </label>
          <textarea
            id="spam-text"
            rows={8}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste email content here..."
            className="w-full resize-y rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-gray-900 placeholder-gray-400"
          />

          <div className="mt-4 flex items-center gap-3">
            <button
              onClick={handleCheck}
              disabled={!text.trim() || isChecking}
              className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 text-white font-medium hover:bg-indigo-500 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              {isChecking ? 'Checking…' : 'Check for Spam'}
            </button>
            <button
              onClick={handleClear}
              disabled={isChecking && !text}
              className="inline-flex items-center justify-center rounded-lg bg-gray-200 px-4 py-2 text-gray-800 font-medium hover:bg-gray-300 transition-colors"
            >
              Clear
            </button>
          </div>
        </div>

        {result && (
          <div className="mt-6 bg-white rounded-xl shadow p-5">
            <h2 className="text-lg font-semibold text-gray-900 mb-3">Result</h2>

            <div className="flex items-center gap-4 mb-4">
              <div className="flex-1">
                {result.score !== null ? (
                  <>
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>SpamAssassin Score</span>
                      <span>{Number.isFinite(result.score) ? result.score.toFixed(2) : 'N/A'}</span>
                    </div>
                    <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          result.score < 3 ? 'bg-green-500' : result.score < 5 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${Math.min(100, Math.max(0, (Number.isFinite(result.score) ? (result.score / 10) * 100 : 0)))}%` }}
                      />
                    </div>
                  </>
                ) : (
                  <div className="text-sm text-red-600">Unable to compute score.</div>
                )}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-800 mb-2">Suggestions</h3>
              <ul className="list-disc pl-5 space-y-1 text-gray-700 text-sm">
                {result.suggestions.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>

            {result.report && (
              <div className="mt-4">
                <h3 className="text-sm font-medium text-gray-800 mb-2">Report</h3>
                <pre className="whitespace-pre-wrap text-xs bg-gray-50 border border-gray-200 rounded-lg p-3 text-gray-800">{result.report}</pre>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SpamChecker; 