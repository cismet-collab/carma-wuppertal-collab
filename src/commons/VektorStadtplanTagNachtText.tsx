interface VektorStadtplanTagNachtTextProps {
  stylesDesc?: string;
}
const VektorStadtplanTagNachtText = ({
  stylesDesc = " (Tag | Nacht)",
}: VektorStadtplanTagNachtTextProps) => {
  return (
    <li>
      <strong>Stadtplan (Tag | Nacht){stylesDesc}</strong>: Mapbox-konformer 
      Vector-Tiles-Kartendienst, gehostet von der{" "}
      <a target="_legal" href="https://cismet.de">
        cismet GmbH
      </a>{" "} 
      für die Stadt Wuppertal. Datengrundlagen: Amtliches 
      Liegenschaftskatasterinformationssystem (ALKIS) Wuppertal 
      (© Stadt Wuppertal, Datenlizenz Deutschland - Zero - Version 2.0), 
      OpenStreetMap (© OpenStreetMap contributors, ODbL) und 
      basemap.de Web Vektor (© 2026 basemap.de / BKG, 
      Datenquellen: © GeoBasis-DE, CC BY 4.0). Zusammenführung 
      der Daten durch die cismet GmbH, ebenso Style-Definitionen 
      für die Tag- und Nachtdarstellung in enger Anlehnung an die 
      kartographische Gestaltung des Stadtplanwerks Ruhrgebiet 2.0 
      des Regionalverbandes Ruhr (RVR), in Wuppertal bisher als 
      „Stadtkarte 2.0“ bezeichnet.
    </li>
  );
};

export default VektorStadtplanTagNachtText;
