import { useState, useEffect } from "react";
import { MenuOutlined, UserOutlined } from "@ant-design/icons";
import { Drawer } from "antd";
import api from "../apiHelpers/api";
import { Link } from "react-router-dom"; // Import Link from react-router-dom for navigation
import "./Header.css"; // Import your CSS file

export default function Header() {
  const [open, setOpen] = useState(false);
  const [placement, setPlacement] = useState("left");

  async function loadCategories() {
    try {
      const res = await api.get("/news/categories?limit=100");
      console.log(res);
      setCategories(res.data?.data);
    } catch (e) {
      console.log(e);
    }
  }

  useEffect(() => {
    loadCategories();
  }, []);

  const [categories, setCategories] = useState([]);
  const [hotLinks, setHotLinks] = useState([
    { name: { en: "India", ka: "ಇಬ್ಬರು ನಕ್ಸಲರ ವಿರುದ್ಧ ಎನ್ಐಎ ಆರೋಪ ಪಟ್ಟಿ" } },
    {
      name: {
        en: "State",
        ka: "ಬಿಜೆಪಿಯಲ್ಲಿ ಮತ್ತೆ ಯಡಿಯೂರಪ್ಪ ಪರ್ವ: ಸಂತೋಷ್‌– ಜೋಶಿಗೆ ಹಿನ್ನಡೆ",
      },
    },
    {
      name: {
        en: "State",
        ka: "ಬೆಂಗಳೂರಿನಲ್ಲಿ ಜಲ ಬಿಕ್ಕಟ್ಟು ತಪ್ಪಿಸಲು ಸಮಗ್ರ ನೀರು ನಿರ್ವಹಣೆ ಅಗತ್ಯ",
      },
    },
    {
      name: {
        en: "State",
        ka: "RCB ಯಾವತ್ತೂ ಕಪ್ ಗೆಲ್ಲಲ್ಲ ಎಂದ CSK ಮಾಜಿ ಆಟಗಾರ",
      },
    },
    {
      name: {
        en: "State",
        ka: "ಬೆಂಗಳೂರು ಸೇರಿದಂತೆ ದೇಶದ ವಿವಿಧ ನಗರಗಳಲ್ಲಿ ಪೆಟ್ರೋಲ್ ದರ ಎಷ್ಟಿದೆ",
      },
    },
    {
      name: {
        en: "State",
        ka: "ಚಾಣಾಕ್ಷ್ಯ ರಾಹುಲ್ ಗಾಂಧಿ ಹೂಡಿಕೆಗಳು ಎಲ್ಲೆಲ್ಲಿವೆ?",
      },
    },
    {
      name: {
        en: "State",
        ka: "ಕಾಂಗ್ರೆಸ್​ಗೆ ಮತ್ತೊಂದು ಶಾಕ್, ವಕ್ತಾರ ಗೌರವ್ ವಲ್ಲಭ್ ರಾಜೀನಾಮೆ",
      },
    },
    {
      name: {
        en: "State",
        ka: "ಕೇಜ್ರಿವಾಲ್ ಮುಖ್ಯಮಂತ್ರಿಯಾಗಿ ಮುಂದುವರೆಯಲಿ ಎಂದ ದೆಹಲಿ ಹೈಕೋರ್ಟ್​",
      },
    },
  ]);

  const [language, setLanguage] = useState("ka");

  const showDrawer = () => {
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
  };

  return (
    <div style={{ borderBottom: "1px solid #ccc" }}>
      <div style={{ display: "flex" }}>
        <div
          style={{
            width: 60,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <MenuOutlined style={{ fontSize: 20 }} onClick={showDrawer} />
          <Drawer
            // title="Basic Drawer"
            placement={placement}
            closable={false}
            onClose={onClose}
            open={open}
            key={placement}
          >
            {categories
              ?.filter((d) => !d.parent_id)
              .map((d, i) => (
                <Link
                  to={`/category/${d.id}`}
                  key={i}
                  style={{ textDecoration: "none", color: "#666" }}
                >
                  <div
                    style={{
                      padding: "5px 15px",
                      margin: "5px 0px",
                      fontSize: 18,
                      borderBottom: "1px solid #ccc",
                    }}
                  >
                    {d.name[language]}
                  </div>
                </Link>
              ))}
          </Drawer>
        </div>
        <div
          style={{
            fontSize: 45,
            color: "#ff0000",
            fontWeight: 600,
            textAlign: "center",
            padding: 10,
            paddingTop: 15,
            flex: 1,
            background: "#ffff",
            backgroundImage: "linear-gradient( to right, orange, yellow)",
          }}
        >
          ಕಡಲ
          {/* <img
            src="https://th.bing.com/th?id=OIP.UTbejLN23e3S4lLg3_lM2gHaHa&w=249&h=250&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2"
            alt="image"
            style={{ width: "60px", height: "60px", borderRadius: "50%" }}
          /> */}
          ವಾಣಿ
        </div>
        <div
          style={{
            width: 80,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <UserOutlined style={{ fontSize: 20 }} />
        </div>
      </div>
      <div
        style={{
          background: "#777",
          padding: 5,
          display: "flex",
          overflowX: "scroll",
          color: "#fff",
        }}
      >
        {categories
          ?.filter((d) => !d.parent_id)
          .map((d, i) => (
            <div
              style={{
                padding: "2px 15px",
                margin: "5px 0px",
                borderRight: "1px solid #ccc",
              }}
              key={i}
            >
              {d.name[language]}
            </div>
          ))}
      </div>
      <div
        style={{
          background: "#ddd",
          padding: 5,
          display: "flex",
          overflow: "hidden",
          color: "#fff",
        }}
      >
        {hotLinks.map((d, i) => (
          <div
            className="marquee name-content"
            key={"hotLinks" + i}
            style={{
              padding: "2px 15px",
              margin: "5px 0px",
              borderRight: "1px solid #ccc",
              display: "table-row",
              minWidth: d.name[language].length * 4,
              minWidth: 500,
              overflow: "scrolling",
              color: "blue",
            }}
          >
            {d.name[language]}
          </div>
        ))}
      </div>
    </div>
  );
}
