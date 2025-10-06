import Paragraphs from "../Paragraphs";
import { useTranslation, Trans } from "react-i18next";

export default function ParagraphSemFading({ colorMode }) {
  const { t } = useTranslation();

  const textClasses = {
    dark: "text-white",
    light: "text-secondary",
    default: "text-white",
  };

  const paragraphClass = textClasses[colorMode] || textClasses.default;

  return (
    <Paragraphs className={`${paragraphClass} text-opacity-80`}>
      <Trans i18nKey="about.paragraph" components={{ br: <br /> }} />
    </Paragraphs>
  );
}
