interface VektorLuftbildkarteTextProps {
  bodenaufloesung?: number;
  details?: string;
}

const VektorLuftbildkarteText = ({
  bodenaufloesung = 3,
  details = "(Details s. Hintergrundkarte Stadtplan)",
}: VektorLuftbildkarteTextProps) => {
  return (
    <li>
      <strong>Luftbildkarte</strong>: (1) Kartendienst (WMS) der Stadt
      Wuppertal. Datengrundlage:{" "}
      <strong>True Orthophoto aus Bildflügen vom 14. und 17.03.2024</strong>, hergestellt
      durch Aerowest GmbH/Dortmund, Bodenauflösung {bodenaufloesung} cm. (True
      Orthophoto: Aus Luftbildern mit hoher Längs- und Querüberdeckung in einem
      automatisierten Bildverarbeitungsprozess berechnetes Bild in
      Parallelprojektion, also ohne Gebäudeverkippung und sichttote Bereiche.)
      © Stadt Wuppertal (
      <a
        target="_legal"
        href="https://www.wuppertal.de/geoportal/Nutzungsbedingungen/NB-GDIKOM-C_Geodaten.pdf"
      >
        NB-GDIKOM C
      </a>
      ). (2) Kartenebenen des Stadtplans (Tag): <strong>Grundriss</strong> als 
      Kartenhintergrund unterhalb des Luftbildes und <strong>Kartenschrift</strong>{" "} 
      zur Überlagerung des Luftbildes {details}.
    </li>
  );
};

export default VektorLuftbildkarteText;
