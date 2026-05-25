import { motion } from "framer-motion";
import { FiTwitter, FiInstagram, FiLinkedin, FiYoutube } from "react-icons/fi";

const cols = {
  Products: [
    "Credit Cards",
    "UPI Payments",
    "CRED Cash",
    "CRED Travel",
    "CRED Store",
    "CRED Garage",
  ],

  Company: ["About Us", "Careers", "Press", "Investors", "Blog", "Design"],

  Support: ["Help Center", "Contact Us", "Report Fraud", "FAQ", "Status"],

  Legal: ["Privacy Policy", "Terms of Use", "Cookie Policy", "Grievance"],
};

export default function Footer() {
  return (
    <footer
      style={{
        background: "#000000",
        borderTop: "1px solid #2A2A2A",
        padding: "56px 24px 28px",
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: "0 auto",
        }}
      >
        {/* Top */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.2fr 1fr 1fr 1fr 1fr",
            gap: 32,
            marginBottom: 48,
          }}
          className="block"
        >
          {/* Brand */}
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginBottom: 16,
              }}
            >
              <div
                style={{
                  width: 32,
                  height: 32,
                  background: "#FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <span
                  style={{
                    fontWeight: 900,
                    color: "#000000",
                    fontSize: 16,
                  }}
                >
                  C
                </span>
              </div>

              <span
                style={{
                  color: "#FFFFFF",
                  letterSpacing: "0.25em",
                  fontSize: 18,
                  fontWeight: 900,
                }}
              >
                CRED
              </span>
            </div>

            <p
              style={{
                color: "#888888",
                fontSize: 13,
                lineHeight: 1.7,
                marginBottom: 20,
              }}
            >
              India's most rewarding credit card management platform. Built for
              the financially responsible.
            </p>

            {/* Socials */}
            <div
              style={{
                display: "flex",
                gap: 8,
              }}
            >
              {[FiTwitter, FiInstagram, FiLinkedin, FiYoutube].map(
                (Icon, i) => (
                  <motion.a
                    key={i}
                    href="#"
                    whileHover={{ scale: 1.15 }}
                    style={{
                      width: 36,
                      height: 36,
                      border: "1px solid #2A2A2A",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#888888",
                      transition: "border-color 0.2s, color 0.2s",
                      textDecoration: "none",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "#FFFFFF";
                      e.currentTarget.style.color = "#FFFFFF";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "#2A2A2A";
                      e.currentTarget.style.color = "#888888";
                    }}
                  >
                    <Icon style={{ fontSize: 14 }} />
                  </motion.a>
                ),
              )}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(cols).map(([section, links]) => (
            <div key={section}>
              <h4
                style={{
                  color: "#FFFFFF",
                  fontSize: 11,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  marginBottom: 16,
                }}
              >
                {section}
              </h4>

              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                {links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      style={{
                        color: "#888888",
                        fontSize: 13,
                        textDecoration: "none",
                        transition: "color 0.2s",
                      }}
                      onMouseEnter={(e) => (e.target.style.color = "#FFFFFF")}
                      onMouseLeave={(e) => (e.target.style.color = "#888888")}
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div
          style={{
            borderTop: "1px solid #2A2A2A",
            paddingTop: 20,
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
          }}
        >
          <p
            style={{
              color: "#888888",
              fontSize: 12,
            }}
          >
            © 2024 Dreamplug Technologies Pvt. Ltd. All rights reserved.
          </p>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#FFFFFF",
                display: "inline-block",
              }}
            />

            <span
              style={{
                color: "#888888",
                fontSize: 12,
              }}
            >
              All systems operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
