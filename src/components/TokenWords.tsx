import { useEffect, useState, useDeferredValue } from 'react';
import { countWords, round3 } from '../lib/samples';

interface Family {
  key: string;
  brand: string;
  drift: number;
  counting: string;
}
interface Kind {
  kind: string;
  /** Tokens per word on OpenAI's encoder, measured at build time. */
  ratio: number;
}
interface Props {
  families: Family[];
  kinds: Kind[];
}

type Direction = 'tokens' | 'words';

const fmt = (n: number) => n.toLocaleString('en-US');

export default function TokenWords({ families, kinds }: Props) {
  const [from, setFrom] = useState<Direction>('tokens');
  const [amount, setAmount] = useState('1000');
  const [familyKey, setFamilyKey] = useState(families[0].key);
  const [kind, setKind] = useState(kinds[0].kind);
  const [text, setText] = useState('');
  const [base, setBase] = useState<{ text: string; tokens: number } | null>(null);
  const [failed, setFailed] = useState(false);
  const deferred = useDeferredValue(text);

  // The encoder is the heavy part, so it loads only once there is text.
  useEffect(() => {
    if (!deferred.trim()) return;
    let live = true;
    setFailed(false);
    import('gpt-tokenizer/encoding/o200k_base')
      .then(({ encode }) => {
        // Pasted text may contain "<|endoftext|>"; count it as plain text.
        const n = encode(deferred, { disallowedSpecial: new Set() }).length;
        if (live) setBase({ text: deferred, tokens: n });
      })
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, [deferred]);

  const family = families.find((f) => f.key === familyKey) ?? families[0];
  const words = countWords(text);
  const counted = words > 0 && base?.text === text ? base.tokens : null;

  const own = counted !== null ? counted / words : null;
  const sampleRatio = kinds.find((k) => k.kind === kind)?.ratio ?? kinds[0].ratio;
  const useOwn = own !== null && kind === 'own';
  const ratio = (useOwn ? own : sampleRatio) * family.drift;

  const n = Number(amount);
  const valid = amount.trim() !== '' && Number.isFinite(n) && n >= 0;
  const result = valid ? round3(from === 'tokens' ? n / ratio : n * ratio) : null;
  const to: Direction = from === 'tokens' ? 'words' : 'tokens';

  return (
    <div className="tw">
      <div className="tw__row">
        <label className="tw__field">
          <span>Convert</span>
          <select value={from} onChange={(e) => setFrom(e.target.value as Direction)}>
            <option value="tokens">Tokens to words</option>
            <option value="words">Words to tokens</option>
          </select>
        </label>
        <label className="tw__field">
          <span>Number of {from}</span>
          <input
            className="mono"
            type="number"
            min="0"
            inputMode="numeric"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </label>
        <label className="tw__field">
          <span>Model family</span>
          <select value={familyKey} onChange={(e) => setFamilyKey(e.target.value)}>
            {families.map((f) => (
              <option key={f.key} value={f.key}>
                {f.brand}
              </option>
            ))}
          </select>
        </label>
        <label className="tw__field">
          <span>Kind of text</span>
          <select
            value={useOwn ? 'own' : kind === 'own' ? kinds[0].kind : kind}
            onChange={(e) => setKind(e.target.value)}
          >
            {kinds.map((k) => (
              <option key={k.kind} value={k.kind}>
                {k.kind}
              </option>
            ))}
            {own !== null && <option value="own">My text, below</option>}
          </select>
        </label>
      </div>

      <p className="tw__out" aria-live="polite">
        <strong className="mono">{result === null ? '—' : `≈ ${fmt(result)}`}</strong> {to}{' '}
        <span className="badge badge--estimated">estimated</span>
      </p>
      <p className="tw__why">
        Uses {ratio.toFixed(2)} tokens per word. A number has no text to count, so this is
        always an estimate. Paste the text for a real count.
      </p>

      <label className="tw__field">
        <span>Or paste your text</span>
        <textarea
          className="mono"
          rows={4}
          spellCheck={false}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Nothing you paste is uploaded."
        />
      </label>
      {words > 0 && (
        <p className="tw__count" aria-live="polite">
          <strong className="mono">{fmt(words)}</strong> words ={' '}
          <strong className="mono">
            {failed
              ? 'could not load the tokenizer'
              : counted === null
                ? '…'
                : fmt(Math.round(counted * family.drift))}
          </strong>{' '}
          {family.brand} tokens{' '}
          <span className={`badge badge--${family.counting}`}>{family.counting}</span>
          {own !== null && !useOwn && (
            <button type="button" onClick={() => setKind('own')}>
              Use this ratio above
            </button>
          )}
        </p>
      )}
    </div>
  );
}
