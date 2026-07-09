import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import GetRequest from "./pages/GetRequest";
import PostRequest from "./pages/PostRequest";
import PutRequest from "./pages/PutRequest";
import DeleteRequest from "./pages/DeleteRequest";
import AxiosInstancePage from "./pages/AxiosInstancePage";
import Interceptors from "./pages/Interceptors";
import Loading from "./pages/Loading";
import ErrorHandling from "./pages/ErrorHandling";
import CrudDemo from "./pages/CrudDemo";
import InterviewQuestions from "./pages/InterviewQuestions";
import Summary from "./pages/Summary";

export default function App() {
  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/get" element={<GetRequest />} />
          <Route path="/post" element={<PostRequest />} />
          <Route path="/put" element={<PutRequest />} />
          <Route path="/delete" element={<DeleteRequest />} />
          <Route path="/instance" element={<AxiosInstancePage />} />
          <Route path="/interceptors" element={<Interceptors />} />
          <Route path="/loading" element={<Loading />} />
          <Route path="/error-handling" element={<ErrorHandling />} />
          <Route path="/crud-demo" element={<CrudDemo />} />
          <Route path="/interview" element={<InterviewQuestions />} />
          <Route path="/summary" element={<Summary />} />
        </Routes>
      </main>
    </div>
  );
}
