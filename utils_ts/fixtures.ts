
import {test} from '@playwright/test'
interface loginDataFixture{
    username: string;
    password: string;
    productName: string;
};
export const customtest = test.extend<{logindatafixture:loginDataFixture}>(
    {
        logindatafixture:
        {
            username:'olint@gmail.com',
            password :'Test@123',
            productName :'ZARA COAT 3'
        }
        }
)