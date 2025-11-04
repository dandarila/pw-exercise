import { get } from 'axios';

async function getActivity() {
    let response = await get('https://www.boredapi.com/api/activity');
    return response;
}


console.log(getActivity)