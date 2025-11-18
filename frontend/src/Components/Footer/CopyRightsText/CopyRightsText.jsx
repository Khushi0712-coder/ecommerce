import { useTranslation } from "react-i18next";
import s from "./CopyRightsText.module.scss";

const CopyRightsText = () => {
  const copyRightTrans = "footer.copyRightsText";
  const { t } = useTranslation();

  return (
    <p className={s.copyRights}>
      © 2025 Kishtwar Bloom. All rights reserved.
      
    </p>
  );
};
export default CopyRightsText;
