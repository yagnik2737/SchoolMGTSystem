export class LoginDto {
    public loginType = 1;
    public userName = '';
    public password = '';
    public loginId = 0;
    public rememberMeToken = null;
    public userId = 0;
    public rememberMe = false;
    public email = '';
    public firstName = '';
    public lastName = '';
    public phone = '';
    public roleId = '';
    public cityId = 1;
    public stateId = 1;
    public countryId = 1;
}

export class LoginResult {
    constructor(
        public succeeded: boolean,
        public errorMsg: string = ''
    ) { }
}
