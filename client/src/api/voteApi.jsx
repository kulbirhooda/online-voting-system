import axios from "./axios";
import auth from "../lib/auth";

async function getCandidates() {
  const { data } = await axios({
    method: "get",
    url: "/api/candidates",
  });
  return data;
}

async function vote({ candidateId }) {
  const { data } = await axios({
    method: "post",
    url: "/api/vote",
    headers: {
      Authorization: `Bearer ${auth.token || ""}`,
    },
    data: {
      candidateId,
    },
  });
  return data;
}

export const voteApi = {
  getCandidates,
  vote,
};
