import LegalPage from "../components/LegalPage";
import { termsDoc } from "../content/legal";

export default function Terms() {
  return <LegalPage doc={termsDoc} otherPath="/privacy" otherLabel="Privacy Policy" />;
}
