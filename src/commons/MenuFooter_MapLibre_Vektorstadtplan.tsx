import { Attribution_MapLibre } from "./Attribution_MapLibre";
import { scroller } from "react-scroll";
import Logo_DigiTalZwilling from "./assets/Logo_DigiTalZwilling.png";

interface MenuFooterPropsVektorstadtplan {
  title?: string;
  version: string;
  setAppMenuActiveMenuSection?: (arg: string) => void;
  hintergrundkarten_zeile1?: string | JSX.Element;
  hintergrundkarten_zeile2?: string | JSX.Element;
  sectionKey?: string;
  skipHintergrundkarten?: boolean;
  skipTeilzwilling?: boolean;
  isTopicMap?: boolean;
}
const MenuFooter_MapLibre_Vektorstadtplan: React.FC<MenuFooterPropsVektorstadtplan> = ({
  title = document.title,
  version,
  setAppMenuActiveMenuSection,
  hintergrundkarten_zeile1 = "Stadtplan (Tag | Nacht) | OpenStreetMap | Luftbildkarte",
  hintergrundkarten_zeile2 = "© Stadt Wuppertal | © OpenStreetMap contributors | © 2026 basmap.de / BKG | @ GeoBasis-DE",
  sectionKey = "help",
  skipHintergrundkarten = false,
  skipTeilzwilling = false,
  isTopicMap = true,
}: MenuFooterPropsVektorstadtplan) => {
  return (
    <div
      style={{
        fontSize: "11px",
        display: "flex",
        alignItems: "center",
      }}
    >
      <div>
        {!skipHintergrundkarten && (
          <>
            <b>Hintergrundkarten</b>: {hintergrundkarten_zeile1}
            <br />
            {hintergrundkarten_zeile2}{" "}
            <a
              className="pleaseRenderAsLink"
              onClick={() => {
                if (setAppMenuActiveMenuSection) {
                  setAppMenuActiveMenuSection(sectionKey);
                  setTimeout(() => {
                    scroller.scrollTo("Datengrundlage", {
                      containerId: "myMenu",
                    });
                  }, 0);
                }
              }}
            >
              (Details und Nutzungsbedingungen)
            </a>
            <br />
          </>
        )}
        <Attribution_MapLibre
          skipTeilzwilling={skipTeilzwilling}
          applicationName={title}
          applicationVersion={version}
          isTopicMap={isTopicMap}
        />
      </div>

      <a
        href="https://smart.wuppertal.de/projekte/digital-zwilling.php"
        target="_blank"
        style={{ flexShrink: "0" }}
        rel="noopener noreferrer"
      >
        <img
          style={{
            marginBottom: 0,
            marginLeft: 20,
            float: "right",
            height: "60px",
          }}
          alt="Logo DigiTal Zwilling"
          height="60"
          src={Logo_DigiTalZwilling}
        />
      </a>
    </div>
  );
};

export default MenuFooter_MapLibre_Vektorstadtplan;
