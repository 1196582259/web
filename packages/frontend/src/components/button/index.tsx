import React from "react";

export default function Button(props: { children?: React.ReactNode }) {
  return (
    <button className="t-ui-button">
      {props.children}
    </button>
  )
}
