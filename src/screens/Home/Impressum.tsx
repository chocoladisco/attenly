import { useState } from 'react'

export function Impressum() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        style={{
          background: 'none',
          border: 'none',
          color: '#666',
          cursor: 'pointer',
          fontSize: '0.8rem',
          padding: 0,
          textDecoration: 'underline',
        }}
      >
        Impressum
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Impressum"
          onClick={() => setOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#1a1a1a',
              border: '1px solid #333',
              borderRadius: '8px',
              padding: '2rem',
              maxWidth: '480px',
              width: '90%',
              position: 'relative',
              color: '#ccc',
              fontFamily: 'monospace',
              lineHeight: 1.7,
            }}
          >
            <button
              onClick={() => setOpen(false)}
              aria-label="Schließen"
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                background: 'none',
                border: 'none',
                color: '#888',
                cursor: 'pointer',
                fontSize: '1.2rem',
                lineHeight: 1,
              }}
            >
              ×
            </button>

            <h2 style={{ marginTop: 0, marginBottom: '1.5rem', color: '#fff', fontSize: '1.2rem' }}>
              Impressum
            </h2>

            <p style={{ marginBottom: '0.25rem', color: '#aaa', fontSize: '0.75rem' }}>
              Angaben gemäß § 5 TMG
            </p>

            <p style={{ marginTop: '1rem', marginBottom: 0 }}>
              Rafael Morales Georgi
            </p>
            <p style={{ margin: 0 }}>Brunnengasse 2</p>
            <p style={{ margin: 0 }}>69117 Heidelberg</p>
            <p style={{ marginTop: 0, marginBottom: '1.5rem' }}>Deutschland</p>

            <p style={{ marginBottom: '0.5rem', color: '#fff', fontSize: '0.85rem' }}>Kontakt</p>
            <p style={{ margin: 0 }}>
              E-Mail:{' '}
              <a href="mailto:chocoladisco@gmail.com" style={{ color: '#aaa' }}>
                chocoladisco@gmail.com
              </a>
            </p>
          </div>
        </div>
      )}
    </>
  )
}
