import React from "react";

const AccountPageTitle = ({ icon: Icon, title }) => {
  return (
    <div style={{ display: "flex", gap: "12px" }}>
      <Icon
        style={{
          width: "24px",
          height: "24px",
          marginTop: "0px",
          color: "#7AC753",
        }}
      />
      <p
        style={{
          color: "#7AC753",
          fontSize: "18px",
          fontStyle: "normal",
          fontWeight: "600",
          lineHeight: "22px",
        }}
      >
        {title}
      </p>
    </div>
  );
};

export default AccountPageTitle;
