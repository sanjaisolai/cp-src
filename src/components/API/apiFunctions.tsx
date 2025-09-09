import axios from "axios";

// export const xApiKey = "";

const post_call_apiUrl = "https://tdy8srd469.execute-api.ap-southeast-1.amazonaws.com/dev/root";

const dashboard_apiUrl = "https://tdy8srd469.execute-api.ap-southeast-1.amazonaws.com/dev/dashboard_api";

const login_apiUrl = "https://7qezsptse2.execute-api.ap-southeast-1.amazonaws.com/dev/login";

const xApiKey = "DkJgIFfhMp1OT8i5yzJtL1Y1Eai5pNFOaiKs80dT";

interface DashboardData {
  event_type: string;
  user_id: string;
}

interface LoginData {
  email: string;
  password: string;
}

export const apiRequest = async (dataParams: string) => {
  const authHeadertoken = {
    Accept: "application/json",
    headers: {
      "Content-Type": "application/json"
     
    },
  };

  try {
    const response = await axios.post(
      dashboard_apiUrl,
      dataParams,
      authHeadertoken
    );
    
    return response.data;
  } catch (error) {
    console.error("Error in API call:", error);
    throw error;
  }
};


export const LoginApiRequest = async (dataParams: string) => {
  const authHeadertoken = {
    Accept: "application/json",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": xApiKey,
    },
  };

  try {
    const response = await axios.post(
      login_apiUrl,
      dataParams,
      authHeadertoken
    );
    
    return response.data;
  } catch (error) {
    console.error("Error in API call:", error);
    throw error;
  }
};

export const apipostcall = async (dataParams: string) => {
  const authHeadertoken = {
    Accept: "application/json",
    headers: {
      "Content-Type": "application/json",
    },
  };
  try {
    const response = await axios.post(
      post_call_apiUrl,
      dataParams,
      authHeadertoken
    );
    
    return response.data;
  } catch (error) {
    console.error("Error in API call:", error);
    throw error;
  }
};
 