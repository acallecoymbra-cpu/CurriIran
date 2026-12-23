import ropewaySmall from "@/assets/andarivel-960.webp";
import ropeway from "@/assets/andarivel-1920.webp";

export const PhotoDivider = () => (
  <div className="pano">
    <img
      src={ropeway}
      srcSet={`${ropewaySmall} 960w, ${ropeway} 1920w`}
      sizes="100vw"
      width={1920}
      height={1440}
      loading="lazy"
      alt="Torres del andarivel de Corocoro, con una vagoneta colgada del cable"
    />
  </div>
);
