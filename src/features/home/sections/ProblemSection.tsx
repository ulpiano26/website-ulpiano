import type { HomeContent } from "../content";
import { DocsConvergeLazy as DocsConverge } from "../visuals/lazy";

export default function ProblemSection({ content }: { content: HomeContent }) {
  const { problem } = content;
  return (
    <section className="hm-section hm-problem bg-white" id="problema" aria-labelledby="problema-title">
      <div className="container">
        <div className="hm-problem__grid">
          <div className="hm-rv">
            <h2 id="problema-title" className="hm-h2">
              {problem.title}
            </h2>
            <p className="hm-lead">{problem.lead}</p>
            <ul className="hm-problem__points">
              {problem.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
          <DocsConverge docs={problem.docs} folder={problem.folder} folderDetail={problem.folderDetail} />
        </div>
      </div>
    </section>
  );
}
