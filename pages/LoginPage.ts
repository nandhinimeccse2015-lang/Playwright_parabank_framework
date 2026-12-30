import{test,expect,Locator, Page} from '@playwright/test'

export class LoginPage{

    private readonly usernameInput : Locator;
    private readonly passwordInput : Locator;
    private readonly LoginButton : Locator;

    constructor(private readonly page:Page){

        this.usernameInput =page.locator("input[name='username']");
        this.passwordInput =page.locator('input[name="password"]');
        this.LoginButton =page.getByRole('button',{name:'Log In'});


    }

    async goto(){
        await this.page.goto('index.htm');
    }

    async login(username:string,password:string){
     
       await this.usernameInput.fill(username);
       await this.passwordInput.fill(password);
       await  this.LoginButton.click()

    }

    async expectEmptyCredentialsError() {
  await expect(
    this.page.getByText('Please enter a username and password.')
  ).toBeVisible();
}

// Verify login was rejected with an error message
async expectInvalidLoginError() {
  // ParaBank normally shows "could not be verified"
  const normalError = this.page.getByText('could not be verified');
  // But the demo site sometimes shows an internal error instead
  const demoError = this.page.getByText('An internal error has occurred');
  // Pass if either error message is visible
  await expect(normalError.or(demoError)).toBeVisible();
}
}
