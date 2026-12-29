interface VektorStadtplanTagNachtTextProps {
  stylesDesc?: string;
}
const VektorStadtplanTagNachtText = ({
  stylesDesc = " (Tag | Nacht)",
}: VektorStadtplanTagNachtTextProps) => {
  return (
    <li>
      <strong>Stadtplan{stylesDesc}</strong>: Mapbox-konformer 
      Vector-Tiles-Kartendienst, gehostet von der{" "}
      <a target="_legal" href="https://cismet.de">
        cismet GmbH
      </a>{" "} 
      für die Stadt Wuppertal. Datengrundlagen: Amtliches 
      Liegenschaftskatasterinformationssystem (ALKIS) Wuppertal 
      (© Stadt Wuppertal,{" "}
      <a target="_legal" href="https://www.govdata.de/dl-de/zero-2-0">
        Datenlizenz Deutschland - Zero - Version 2.0
      </a>), 
      OpenStreetMap (© OpenStreetMap contributors,{" "}
      <a
        target="_legal"
        href="https://www.opendatacommons.org/licenses/odbl/1.0/"
      >
        ODbL
      </a>){" "} 
      und{" "}
      <a target="_legal" href="https://basemap.de/">
        basemap.de Web Vektor
      </a>{" "}  
      (© 2026 basemap.de / BKG, Datenquellen: © GeoBasis-DE,{" "}
      <a target="_legal" href="https://creativecommons.org/licenses/by/4.0/">
        CC BY 4.0
      </a>).{" "} 
      Zusammenführung der Daten durch die cismet GmbH, ebenso 
      Style-Definitionen für die Tag- und Nachtdarstellung in enger 
      Anlehnung an die kartographische Gestaltung des{" "}
      <a target="_legal" href="https://hilfe.geoportal.ruhr/spw2-dokumentation/index.html">
        Stadtplanwerks Ruhrgebiet 2.0
      </a>{" "}  
      des Regionalverbandes Ruhr (RVR), in Wuppertal bisher als 
      "Stadtkarte 2.0" bezeichnet.
    </li>
  );
};

export default VektorStadtplanTagNachtText;
