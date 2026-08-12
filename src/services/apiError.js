import axios from "axios";

function getApiErrorMessage(error) {
  if (axios.isAxiosError(error)) {
    if (error.response) {
      return (
        error.response.data?.message ||
        `Request failed with status ${error.response.status}.`
      );
    }

    if (error.request) {
      return "Unable to connect to the server.";
    }

    return error.message || "Something went wrong.";
  }

  return "An unexpected error occurred.";
}

export default getApiErrorMessage;
