import React from "react";
import "../App.css";
import Link from "./Link";

const LINK_STYLE = { color: "#d68a00" };

// Yellow card above the about card.
const Callout = () => {
  return (
    <div className="callout-card letter">
      <span role="img" aria-label="eyes">
        👀
      </span>{" "}
      I'm actively looking for a{" "}
      <strong>Research Internship for Summer '27</strong>! I'm interested in
      multimodal reasoning (post-training or agentic systems), adaptive agents
      in interactions, and human-AI alignment (see{" "}
      <Link
        url={`${process.env.PUBLIC_URL}/ANYA_JI_CV.pdf`}
        text={"my CV"}
        style={LINK_STYLE}
      />
      ). Feel free to reach out to me through{" "}
      <a href="mailto:anyaji@berkeley.edu" style={LINK_STYLE}>
        email
      </a>
      ! I'm also open to any collaboration on any of the topics above or
      adjacent (e.g., embodied reasoning)!
    </div>
  );
};

export default Callout;
