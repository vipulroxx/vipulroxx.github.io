import React from "react";
import YouTubeIcon from "@mui/icons-material/YouTube";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";
import Reveal from "./fx/Reveal";
import SectionHeader from "./fx/SectionHeader";
import TiltCard from "./fx/TiltCard";
import channelBanner from "../static/img/spotlight/learn-with-vipul.webp";
import kisaanHome from "../static/img/projects/ameer-kisaan.jpg";
import samadhaanHome from "../static/img/projects/samadhaan.jpg";
import kisaanLogo from "../static/img/spotlight/ameer-kisaan-logo.png";

const KISAAN_URL = "https://ameer-kisaan.onrender.com";
const KISAAN_FEATURES = ["🤖 Kisaan AI", "🌦️ Live weather", "🌱 Crop guides", "🐛 Pest help", "🏛️ Govt schemes"];

const SAMADHAAN_URL = "https://samadhaansindri.42web.io";

const CHANNEL_NAME = "Learn with Vipul";

/** The @handle in a channel URL, if it has one. */
const channelHandle = (url: string) => url.match(/@[^/?#]+/)?.[0];

/** Big homepage widgets. The YouTube one only appears once a channel URL is set. */
export default function Spotlight({ youtubeUrl }: { youtubeUrl: string }) {
  return (
    <section className="home-section">
      <SectionHeader kicker="01 / Spotlight" title="Right now" sub="What I'm putting out into the world." />
      <div className="spot-grid">
        {youtubeUrl && (
          <Reveal>
            <a className="spot-link" href={youtubeUrl} target="_blank" rel="noopener noreferrer">
              <TiltCard className="spot-card spot-yt" max={6}>
                <div className="spot-media">
                  <img src={channelBanner} alt="Learn with Vipul: software engineering, one step at a time" loading="lazy" />
                </div>
                <div className="spot-body">
                  <span className="spot-label">
                    <YouTubeIcon fontSize="small" /> YouTube
                  </span>
                  <h3>{CHANNEL_NAME}</h3>
                  {channelHandle(youtubeUrl) && <span className="spot-handle">{channelHandle(youtubeUrl)}</span>}
                  <p>Come watch, and subscribe if you like what you see.</p>
                  <span className="spot-cta">
                    Watch on YouTube <ArrowOutwardIcon fontSize="small" />
                  </span>
                </div>
              </TiltCard>
            </a>
          </Reveal>
        )}

        <Reveal delay={youtubeUrl ? 120 : 0}>
          <a className="spot-link" href={KISAAN_URL} target="_blank" rel="noopener noreferrer">
            <TiltCard className="spot-card spot-kisaan" max={6}>
              <div className="spot-media spot-shot">
                <img src={kisaanHome} alt="Ameer Kisaan homepage" loading="lazy" />
              </div>
              <div className="spot-body">
                <img className="spot-logo" src={kisaanLogo} alt="" />
                <span className="spot-label live-dot">Live app</span>
                <h3>Ameer Kisaan</h3>
                <p>A free AI-assisted farming app for Jharkhand's growers.</p>
                <div className="spot-tags">
                  {KISAAN_FEATURES.map((f) => (
                    <span key={f}>{f}</span>
                  ))}
                </div>
                <span className="spot-cta">
                  Open the app <ArrowOutwardIcon fontSize="small" />
                </span>
              </div>
            </TiltCard>
          </a>
        </Reveal>

        <Reveal className="spot-wide" delay={120}>
          <a className="spot-link" href={SAMADHAAN_URL} target="_blank" rel="noopener noreferrer">
            <TiltCard className="spot-card spot-samadhaan" max={6}>
              <div className="spot-media spot-shot">
                <img src={samadhaanHome} alt="Samadhaan homepage" loading="lazy" />
              </div>
              <div className="spot-body">
                <span className="spot-label live-dot">Live app</span>
                <h3>Samadhaan</h3>
                <p>Every problem at home has a samadhaan. Residents report an issue with a photo and watch it get fixed.</p>
                <span className="spot-cta">
                  Open the app <ArrowOutwardIcon fontSize="small" />
                </span>
              </div>
            </TiltCard>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
