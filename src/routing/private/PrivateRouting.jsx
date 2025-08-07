import { Routes, Route } from "react-router-dom";
import Dashboard from "../../pages/private/dashboard/Dashboard";
import Users from "../../pages/private/user/Users";
import { UsersDetails } from "../../pages/private/user/details/UsersDetails";
import { Subscription } from "../../pages/private/subscription/Subscription";
import Prompts from "../../pages/private/prompts/Prompts";
import PromptDetails from "../../pages/private/prompts/details/PromptDetails";
import { PromptsList } from "../../pages/private/prompts/details/PromptsList";
import PrivateNotFound from "../../pages/private/notFound/PrivateNotFound";
import Subjects from "../../pages/private/subjects/Subjects";
import { UserSubjectChapters } from "../../pages/private/user/chapters/Chapters";
import { UserSubjectNotes } from "../../pages/private/user/notes/UserSubjectNotes ";
import ScreenContents from "../../pages/private/cms/Screens";
import ScreenContentCreate from "../../pages/private/cms/create/ScreenContentCreate";
import Intro from "../../pages/private/cms/Intro";
import FAQ from "../../pages/private/cms/FAQ";
import HelpAndSupport from "../../pages/private/cms/HelpAndSupport";
import PrivacyPolicy from "../../pages/private/cms/PrivacyPolicy";
import TermsOfUse from "../../pages/private/cms/TermsOfUse";

export const PrivateRouting = () => {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/users" element={<Users />} />
      <Route path="/subscriptions" element={<Subscription />} />
      <Route path="/users/:id" element={<UsersDetails />} />
      <Route path="/users/prompt-details/:id" element={<PromptDetails />} />
      <Route path="/users/:userId/subjects/:subject" element={<UserSubjectChapters />} />
      {/* <Route path="/products" element={<Products />} />
      <Route path="/settings" element={<Settings />} /> */}
      <Route path="/prompts" element={<Prompts />} />
      <Route path="/subjects" element={<Subjects />} />
      <Route path="/users/:userId/subject/:subject/chapter/:chapterName/notes" element={<UserSubjectNotes />} />
      <Route path="/prompts/prompts-lists/:id" element={<PromptsList />} />
      <Route path="/prompts/prompts-lists/details/:id" element={<PromptDetails />} />
      <Route path="/*" element={<PrivateNotFound />} />
       <Route path="/cms/intro" element={<Intro />} />
       <Route path="/cms/faq" element={<FAQ />} />
       <Route path="/cms/help-support" element={<HelpAndSupport />} />
       <Route path="/cms/privacy-policy" element={<PrivacyPolicy />} />
       <Route path="/cms/terms-of-use" element={<TermsOfUse />} />
       <Route path="/screen-contents/create" element={<ScreenContentCreate />} />
      {/*<Route path="/settings" element={<Settings />} /> */}
    </Routes>
  );
};

export default PrivateRouting;