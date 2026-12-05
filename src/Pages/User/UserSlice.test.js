import userReducer, { clearUser, fetchUserDetails } from './UserSlice';

afterEach(() => {
  localStorage.clear();
});

test('persists authenticated user data and clears credentials on logout', () => {
  const user = {
    id: 1,
    username: 'test-user',
    accessToken: 'access-token',
    refreshToken: 'refresh-token'
  };
  const authenticatedState = userReducer(
    undefined,
    fetchUserDetails.fulfilled(user, 'request-id')
  );

  expect(authenticatedState.UserDetails).toEqual(user);
  expect(JSON.parse(localStorage.getItem('user'))).toEqual(user);

  localStorage.setItem('accessToken', user.accessToken);
  localStorage.setItem('refreshToken', user.refreshToken);
  localStorage.setItem('token', 'legacy-token');

  const loggedOutState = userReducer(authenticatedState, clearUser());

  expect(loggedOutState.UserDetails).toBeNull();
  expect(localStorage.getItem('user')).toBeNull();
  expect(localStorage.getItem('accessToken')).toBeNull();
  expect(localStorage.getItem('refreshToken')).toBeNull();
  expect(localStorage.getItem('token')).toBeNull();
});
