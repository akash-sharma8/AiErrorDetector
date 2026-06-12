import ReactMarkdown from "react-markdown";

export default function ResponseBox({ response }) {
  return (
    <div className="prose prose-invert max-w-none mt-8">
      <ReactMarkdown>
        {response}
      </ReactMarkdown>
    </div>
  );
}