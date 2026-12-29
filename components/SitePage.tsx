import Behaviour from "./Behaviour";
import Motion from "./Motion";
export default function SitePage({ css, body, scripts }: { css: string; body: string; scripts: string[] }) {
  return (<>
    <style dangerouslySetInnerHTML={{ __html: css }} />
    <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: body }} />
    <Behaviour scripts={scripts} />
    <Motion />
  </>);
}
