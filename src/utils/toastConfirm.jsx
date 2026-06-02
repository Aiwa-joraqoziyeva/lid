import toast from 'react-hot-toast';

/**
 * window.confirm() o'rniga toast notification bilan tasdiqlash
 * Returns Promise<boolean>
 */
export function toastConfirm(message) {
  return new Promise((resolve) => {
    toast(
      (t) => {
        const handleYes = () => {
          toast.dismiss(t.id);
          resolve(true);
        };

        const handleNo = () => {
          toast.dismiss(t.id);
          resolve(false);
        };

        return (
          <div
            style={{  display: 'flex', flexDirection: 'column',    gap: '10px',  textAlign: 'center',   minWidth: '260px',  }}  >
            <span
              style={{  fontSize: '14px',   fontWeight: 500,   color: '#1e293b',  lineHeight: 1.5,  }}  >
              {message}
            </span>

            <div
              style={{ display: 'flex', gap: '8px',  justifyContent: 'center',   }} >
              <button   onClick={handleNo}   style={{    padding: '6px 14px',   borderRadius: '10px',  border: '1px solid #cbd5e1',  background: '#f8fafc',     color: '#0f172a',
                  fontSize: '12px',
                  cursor: 'pointer',  }} >
                Bekor qilish
              </button>

              <button
                onClick={handleYes}
                style={{
                  padding: '6px 14px',
                  borderRadius: '10px',
                  border: 'none',
                  background: '#ff6b2b',
                  color: '#fff',
                  fontSize: '12px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}  >
                Ha o'chirish
              </button>
            </div>
          </div>
        );
      },
      {
        duration: Infinity,
        position: 'top-center',
        style: {
          padding: '14px',
          borderRadius: '12px',
          boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
          border: '1px solid #fee2e2',
          background: '#fff',
          maxWidth: '350px',
        },
      }
    );
  });
}