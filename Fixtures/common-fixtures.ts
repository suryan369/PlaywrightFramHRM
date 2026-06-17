import { test as baseTest} from '../Fixtures/pom-fixtures';
import CommonUtils from '../utils/CommonUtils';

type CommonFixtureType={
    //Here we can add more common fixtures as per requirement
    commonUtils:CommonUtils;
}

//This is the common fixture which can be used across all the test files. We can add more common fixtures as per requirement
export const test =baseTest.extend<CommonFixtureType>({
    commonUtils:async({ },use)=>{          
        const commonUtils= new CommonUtils();
        await use(commonUtils);
    }
})