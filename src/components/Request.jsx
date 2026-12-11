import { useEffect } from 'react';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { BASE_URL, DEFAULT_PHOTO } from '../utils/constants';
import { addRequest, removeRequest } from '../utils/requestSlice';
import { DEMO_REQUESTS } from '../utils/demoData';

const Request = () => {

    const requests = useSelector((state) => state.requests);
    const dispatch = useDispatch();

    const reviewRequest = async (status, _id) => {
        try {
            await axios.post(
                BASE_URL + "/review/" + status + "/" + _id,
                {},
                { withCredentials: true }
            );
            dispatch(removeRequest(_id));
        } catch (err) {
            console.log(err);
        }
    };

    const fetchRequests = async () => {
        try {
            const res = await axios.get(BASE_URL + "/request/recieved", {
                withCredentials: true,
            });
            dispatch(addRequest(res.data.data));
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchRequests();
    }, []);

    if (!requests) return null;

    // show sample cards only while there are no real requests
    const isDemo = requests.length === 0;
    const list = isDemo ? DEMO_REQUESTS : requests;

    return (
        <div className="text-center my-10 px-4">
            <h1 className="text-3xl text-white font-bold">Requests</h1>

            {isDemo && (
                <p className="text-sm text-gray-400 mt-2">
                    Sample data shown. It disappears when you get real requests.
                </p>
            )}

            {list.map((request) => {
                const sender = request.fromUserId || request.formUserId;
                if (!sender) return null;
                const { firstName, lastName, photoURL, age, gender, skills } = sender;

                return (
                    <div key={request._id}
                        className="flex flex-col sm:flex-row sm:justify-between items-center gap-3 my-4 p-4 rounded-lg bg-base-300 w-full max-w-2xl mx-auto">
                        <div className="flex items-center gap-4 min-w-0">
                            <img alt="photo"
                                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover shrink-0"
                                src={photoURL || DEFAULT_PHOTO} />
                            <div className="text-left min-w-0">
                                <h2 className="font-bold text-xl">{firstName + " " + lastName}</h2>
                                {age && gender && <p>{age + ", " + gender}</p>}
                                {skills && skills.length > 0 && <p>Skills : {skills.join(", ")}</p>}
                            </div>
                        </div>

                        <div className="flex gap-2">
                            <button className="btn btn-outline btn-primary" disabled={isDemo}
                                onClick={() => reviewRequest("rejected", request._id)}>Reject</button>
                            <button className="btn btn-outline btn-secondary" disabled={isDemo}
                                onClick={() => reviewRequest("accepted", request._id)}>Accept</button>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default Request;