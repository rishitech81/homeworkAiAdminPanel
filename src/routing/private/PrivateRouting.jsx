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
import ScreenContents from "../../pages/private/screenContents/Screens";
import ScreenContentCreate from "../../pages/private/screenContents/create/ScreenContentCreate";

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
       <Route path="/screen-contents" element={<ScreenContents />} />
       <Route path="/screen-contents/create" element={<ScreenContentCreate />} />
      {/*<Route path="/settings" element={<Settings />} /> */}
    </Routes>
  );
};

export default PrivateRouting;