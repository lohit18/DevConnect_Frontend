import axios from 'axios';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { BASE_URL, DEFAULT_PHOTO } from '../utils/constants';
import { addConnection } from '../utils/connectionSlice';
import { DEMO_CONNECTIONS } from '../utils/demoData';

const Connections = () => {

    const dispatch = useDispatch();
    const connections = useSelector((state) => state.connections);

    const fetchConnections = async () => {
        try {
            const res = await axios.get(BASE_URL + "/connections", {
                withCredentials: true,
            });
            dispatch(addConnection(res.data.data));
        } catch (err) {
            console.log(err.response?.data);
        }
    };

    useEffect(() => {
        fetchConnections();
    }, []);

    if (!connections) return null;

    // show sample cards only while there are no real connections
    const isDemo = connections.length === 0;
    const list = isDemo ? DEMO_CONNECTIONS : connections;

    return (
        <div className="text-center my-10 px-4">
            <h1 className="text-3xl text-white font-bold">Connections</h1>

            {isDemo && (
                <p className="text-sm text-gray-400 mt-2">
                    Sample data shown. It disappears when you get real connections.
                </p>
            )}

            {list.map((connection) => {
                const { _id, firstName, lastName, photoURL, age, gender, skills } = connection;
                return (
                    <div key={_id}
                        className="flex items-center gap-4 my-4 p-4 rounded-lg bg-base-300 w-full max-w-xl mx-auto">
                        <img alt="photo"
                            className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover shrink-0"
                            src={photoURL || DEFAULT_PHOTO} />
                        <div className="text-left min-w-0">
                            <h2 className="font-bold text-xl">{firstName + " " + lastName}</h2>
                            {age && gender && <p>{age + ", " + gender}</p>}
                            {skills && skills.length > 0 && <p>Skills : {skills.join(", ")}</p>}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default Connections;