import {
    BrowserRouter,
    Navigate,
    Route,
    Routes,
} from 'react-router-dom';
import CreateCardPage from '@/pages/create-card';
import { AppProvider } from '@/context/AppContext';
// import AppLayout from '@/components/AppLayout';

// import CardTemplate from '@/pages/card-template';
// import Collection from '@/pages/collection';

// import Dashboard from '@/pages/dashboard';
// import Member from '@/pages/member';
// import Setting from '@/pages/setting';
// import Transaction from '@/pages/transaction';

export default function App() {
    return (
        <AppProvider>
            <BrowserRouter>
                <Routes>
                    {/* <Route element={<AppLayout />}>
                        <Route index element={<Dashboard />} />
                        <Route path="dashboard" element={<Dashboard />} />
                        <Route path="member" element={<Member />} />
                        <Route path="create-card" element={<CreateCardPage />} />
                        <Route path="collection" element={<Collection />} />
                        <Route path="transaction" element={<Transaction />} />
                        <Route path="card-template" element={<CardTemplate />} />
                        <Route path="setting" element={<Setting />} />
                    </Route> */}
                    <Route index element={<CreateCardPage />} />
                    <Route
                        path="create-card"
                        element={<CreateCardPage />}
                    />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </BrowserRouter>
        </AppProvider>
    );
}
