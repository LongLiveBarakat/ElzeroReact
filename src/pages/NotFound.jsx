import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router"; // Use "react-router-dom" if you're on React Router v6

export default function NotFound() {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);

  // Optional: subtle progress animation that takes the user home at 100%

  return (
    <>
      <style>{`
        .bsod-container {
          min-height: 100vh;
          width: 100%;
          background-color: #0078d7;
          color: #ffffff;
          font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px 24px;
          box-sizing: border-box;
        }

        .bsod-content {
          max-width: 820px;
          width: 100%;
        }

        .bsod-emoji {
          font-size: clamp(4.5rem, 12vw, 8.5rem);
          font-weight: 300;
          line-height: 1;
          margin: 0 0 28px 0;
          user-select: none;
        }

        .bsod-message {
          font-size: clamp(1.2rem, 2.6vw, 1.85rem);
          font-weight: 300;
          line-height: 1.45;
          margin: 0 0 24px 0;
        }

        .bsod-progress {
          font-size: clamp(1.1rem, 2.2vw, 1.6rem);
          font-weight: 300;
          margin: 0 0 36px 0;
        }

        .bsod-details {
          display: flex;
          align-items: flex-start;
          gap: 20px;
          flex-wrap: wrap;
        }

        .bsod-qr {
          width: 104px;
          height: 104px;
          background: #ffffff;
          padding: 6px;
          box-sizing: border-box;
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          grid-template-rows: repeat(5, 1fr);
          gap: 3px;
          flex-shrink: 0;
        }

        .bsod-qr span {
          background-color: #0078d7;
        }

        .bsod-qr span.empty {
          background-color: transparent;
        }

        .bsod-info {
          font-size: 0.95rem;
          font-weight: 300;
          line-height: 1.6;
        }

        .bsod-info p {
          margin: 0 0 12px 0;
        }

        .bsod-link {
          color: #ffffff;
          text-decoration: underline;
          text-underline-offset: 4px;
          font-weight: 400;
        }

        .bsod-link:hover {
          opacity: 0.85;
        }

        .bsod-stopcode {
          font-size: 0.85rem;
          opacity: 0.95;
          margin-top: 4px;
        }
      `}</style>

      <main className="bsod-container">
        <div className="bsod-content">
          <div className="bsod-emoji">:(</div>

          <p className="bsod-message">
            This page ran into a dead end and doesn&apos;t exist. We&apos;re
            just checking the URL you entered, and then we&apos;ll send you back
            home.
          </p>

          <p className="bsod-progress">{progress}% complete</p>

          <div className="bsod-details">
            {/* Simple CSS grid block styled like the BSOD QR code */}
            <div className="bsod-qr" aria-hidden="true">
              <span /> <span /> <span /> <span className="empty" /> <span />
              <span /> <span className="empty" /> <span /> <span />{" "}
              <span className="empty" />
              <span /> <span /> <span /> <span className="empty" /> <span />
              <span className="empty" /> <span /> <span className="empty" />{" "}
              <span /> <span />
              <span /> <span className="empty" /> <span /> <span /> <span />
            </div>

            <div className="bsod-info">
              <p>
                To get back on track, head to{" "}
                <Link to="/" className="bsod-link">
                  the home page
                </Link>
                .
              </p>
              <p className="bsod-stopcode">
                If you call a support person, give them this info:
                <br />
                Stop code: PAGE_NOT_FOUND_404
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
