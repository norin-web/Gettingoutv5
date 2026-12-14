import LegalPage from "../components/LegalPage";
import { privacyDoc } from "../content/legal";

export default function Privacy() {
  return <LegalPage doc={privacyDoc} otherPath="/terms" otherLabel="Terms of Use" />;
}
