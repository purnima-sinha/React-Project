import { call, put, takeLatest } from "redux-saga/effects";
import { loginRequest, loginSuccess, logout } from "../slices/authSlice";
import { msalInstance } from "../../services/msalConfig";

function* loginSaga() {
    try {
        const response = yield call([msalInstance, msalInstance.loginPopup], {
            scopes: ["openid", "profile", "email"],
            codeChallengeMethod: "S256", // Enables PKCE
        });

        const account = response.account;
        const accessTokenResponse = yield call([msalInstance, msalInstance.acquireTokenSilent], {
            scopes: ["User.Read"],
            account: account,
        });

        const accessToken = accessTokenResponse.accessToken;

        // Store token in sessionStorage (secure option for SPAs)
        sessionStorage.setItem("accessToken", accessToken);

        yield put(loginSuccess({ user: account, accessToken }));
    } catch (error) {
        console.error("Login failed", error);
    }
}

function* logoutSaga() {
    sessionStorage.removeItem("accessToken");
    yield call([msalInstance, msalInstance.logoutPopup]);
    yield put(logout());
}

export function* authWatcherSaga() {
    yield takeLatest(loginRequest.type, loginSaga);
    yield takeLatest(logout.type, logoutSaga);
}
import { call, put, takeLatest } from "redux-saga/effects";
import { loginRequest, loginSuccess, logout } from "../slices/authSlice";
import { msalInstance } from "../../services/msalConfig";

function* loginSaga() {
    try {
        const response = yield call([msalInstance, msalInstance.loginPopup], {
            scopes: ["openid", "profile", "email"],
            codeChallengeMethod: "S256", // Enables PKCE
        });

        const account = response.account;
        const accessTokenResponse = yield call([msalInstance, msalInstance.acquireTokenSilent], {
            scopes: ["User.Read"],
            account: account,
        });

        const accessToken = accessTokenResponse.accessToken;

        // Store token in sessionStorage (secure option for SPAs)
        sessionStorage.setItem("accessToken", accessToken);

        yield put(loginSuccess({ user: account, accessToken }));
    } catch (error) {
        console.error("Login failed", error);
    }
}

function* logoutSaga() {
    sessionStorage.removeItem("accessToken");
    yield call([msalInstance, msalInstance.logoutPopup]);
    yield put(logout());
}

export function* authWatcherSaga() {
    yield takeLatest(loginRequest.type, loginSaga);
    yield takeLatest(logout.type, logoutSaga);
}
