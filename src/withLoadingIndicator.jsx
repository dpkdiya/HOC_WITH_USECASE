import React from "react";

const withLoadingIndicator = (WrappedComponent) => {
  const WithLoading = (props) => {
    const { isLoading, loaderText = "Loading...", ...rest } = props;

    return isLoading ? (
      <div className="spinner" role="status" aria-live="polite" aria-busy="true">
        <div className="spinner__ring" />
        <div>{loaderText}</div>
      </div>
    ) : (
      <WrappedComponent {...rest} />
    );
  };

  // Nice-to-have: better React DevTools name
  WithLoading.displayName = `withLoadingIndicator(${WrappedComponent.displayName || WrappedComponent.name || "Component"})`;

  return WithLoading;
};

export default withLoadingIndicator;
