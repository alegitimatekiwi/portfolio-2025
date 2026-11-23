import { useLocation, useNavigate } from "react-router-dom";

/*
  Back button behavior for project pages.
  If the visitor got here by clicking around the site, go back one step
  (so they return to where they were on the home page). If they landed on
  this page directly (a shared link, LinkedIn, a new tab), there is no
  in-site page to go back to, so send them to the home page instead of
  doing nothing or leaving the site.
*/
export default function useGoBack(fallback = "/") {
  const navigate = useNavigate();
  const location = useLocation();

  return () => {
    // React Router gives the first page of a visit the key "default".
    if (location.key !== "default") navigate(-1);
    else navigate(fallback);
  };
}
