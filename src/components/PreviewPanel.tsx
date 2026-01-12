type PreviewPanelProps = {
  url: string;
  onUrlChange: (value: string) => void;
  onReload: () => void;
  iframeKey: number;
};

export function PreviewPanel({
  url,
  onUrlChange,
  onReload,
  iframeKey,
}: PreviewPanelProps) {
  return (
    <section className="preview-panel">
      <div className="preview-toolbar">
        <input
          className="preview-input"
          type="url"
          value={url}
          onChange={(event) => onUrlChange(event.target.value)}
          placeholder="http://localhost:3000"
          aria-label="Preview URL"
        />
        <button className="ghost preview-reload" type="button" onClick={onReload}>
          Reload
        </button>
      </div>
      <div className="preview-frame">
        <iframe key={iframeKey} title="Local preview" src={url} />
      </div>
    </section>
  );
}
