import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

const AppDataContext = createContext();

const API_BASE = 'http://localhost:8080/api';

// Helper to format dates to DD/MM/YYYY
export const formatDateString = (dateObj) => {
  if (!dateObj) return '';
  const d = new Date(dateObj);
  if (isNaN(d.getTime())) return dateObj; // fallback if already string
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  return `${day}/${month}/${year}`;
};

// Seed realistic dummy data
const initialRoutes = [
  { id: '1', name: 'Koyambedu', clientCount: 100 },
  { id: '2', name: 'Thiruvottiyur', clientCount: 3 },
  { id: '3', name: 'Kaladipet', clientCount: 3 }
];

const initialClients = [
  {
    id: 'C001',
    routeId: '1',
    routeName: 'Koyambedu',
    name: 'Ramesh Kumar',
    contact: '9876543210',
    email: 'ramesh@gmail.com',
    businessName: 'Koyambedu Fruit Stall',
    businessAddress: {
      doorNo: '12',
      address1: 'Market Road',
      address2: 'Block A',
      city: 'Chennai',
      district: 'Chennai',
      state: 'Tamil Nadu',
      pincode: '600107',
      landmark: 'Near Bus Stand'
    },
    residenceAddress: {
      doorNo: '12',
      address1: 'Market Road',
      address2: 'Block A',
      city: 'Chennai',
      district: 'Chennai',
      state: 'Tamil Nadu',
      pincode: '600107',
      landmark: 'Near Bus Stand'
    },
    sameAddress: true,
    loanAmount: 100000,
    balance: 85000,
    paymentCycle: 'Daily',
    noOfDays: 100,
    startDate: '2026-04-01',
    endDate: '2026-07-10',
    issueDate: '2026-03-28',
    status: 'Green',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    idProof: 'id_proof_ramesh.pdf',
    addressProof: 'address_proof_ramesh.pdf'
  },
  {
    id: 'C002',
    routeId: '1',
    routeName: 'Koyambedu',
    name: 'Anjali Sharma',
    contact: '9123456789',
    email: 'anjali@gmail.com',
    businessName: 'Anjali Fancy Store',
    businessAddress: {
      doorNo: '45',
      address1: 'Bazaar Street',
      address2: 'Phase II',
      city: 'Chennai',
      district: 'Chennai',
      state: 'Tamil Nadu',
      pincode: '600107',
      landmark: 'Opposite Temple'
    },
    residenceAddress: {
      doorNo: '201',
      address1: 'Green Meadows Apartment',
      address2: 'Anna Nagar',
      city: 'Chennai',
      district: 'Chennai',
      state: 'Tamil Nadu',
      pincode: '600040',
      landmark: 'Near Tower Park'
    },
    sameAddress: false,
    loanAmount: 50000,
    balance: 12000,
    paymentCycle: 'Daily',
    noOfDays: 50,
    startDate: '2026-04-10',
    endDate: '2026-05-30',
    issueDate: '2026-04-08',
    status: 'Green',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    idProof: 'id_proof_anjali.pdf',
    addressProof: 'address_proof_anjali.pdf'
  },
  {
    id: 'C003',
    routeId: '1',
    routeName: 'Koyambedu',
    name: 'Velu M',
    contact: '9944332211',
    email: 'velum@gmail.com',
    businessName: 'Velu Tea & Snacks',
    businessAddress: {
      doorNo: '8B',
      address1: 'High Road',
      address2: 'Nerkundram',
      city: 'Chennai',
      district: 'Chennai',
      state: 'Tamil Nadu',
      pincode: '600107',
      landmark: 'Pillayar Kovil'
    },
    residenceAddress: {
      doorNo: '8B',
      address1: 'High Road',
      address2: 'Nerkundram',
      city: 'Chennai',
      district: 'Chennai',
      state: 'Tamil Nadu',
      pincode: '600107',
      landmark: 'Pillayar Kovil'
    },
    sameAddress: true,
    loanAmount: 30000,
    balance: 28000,
    paymentCycle: 'Daily',
    noOfDays: 60,
    startDate: '2026-05-01',
    endDate: '2026-06-30',
    issueDate: '2026-04-28',
    status: 'Red',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    idProof: 'id_proof_velu.pdf',
    addressProof: 'address_proof_velu.pdf'
  },
  {
    id: 'C004',
    routeId: '1',
    routeName: 'Koyambedu',
    name: 'Priya S',
    contact: '8877665544',
    email: 'priyas@gmail.com',
    businessName: 'Priya Tailoring',
    businessAddress: {
      doorNo: '14',
      address1: 'Station Road',
      address2: 'Koyambedu',
      city: 'Chennai',
      district: 'Chennai',
      state: 'Tamil Nadu',
      pincode: '600107',
      landmark: 'Near Metro Station'
    },
    residenceAddress: {
      doorNo: '14',
      address1: 'Station Road',
      address2: 'Koyambedu',
      city: 'Chennai',
      district: 'Chennai',
      state: 'Tamil Nadu',
      pincode: '600107',
      landmark: 'Near Metro Station'
    },
    sameAddress: true,
    loanAmount: 60000,
    balance: 60000,
    paymentCycle: 'Monthly',
    noOfDays: 120,
    startDate: '2026-05-15',
    endDate: '2026-09-12',
    issueDate: '2026-05-12',
    status: 'Red',
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
    idProof: 'id_proof_priya.pdf',
    addressProof: 'address_proof_priya.pdf'
  },
  {
    id: 'C005',
    routeId: '2',
    routeName: 'Thiruvottiyur',
    name: 'Karthik Raja',
    contact: '7766554433',
    email: 'karthik@gmail.com',
    businessName: 'Raja Mobile Service',
    businessAddress: {
      doorNo: '23',
      address1: 'Theradi Street',
      address2: 'Thiruvottiyur',
      city: 'Chennai',
      district: 'Chennai',
      state: 'Tamil Nadu',
      pincode: '600019',
      landmark: 'Near Theradi Metro'
    },
    residenceAddress: {
      doorNo: '23',
      address1: 'Theradi Street',
      address2: 'Thiruvottiyur',
      city: 'Chennai',
      district: 'Chennai',
      state: 'Tamil Nadu',
      pincode: '600019',
      landmark: 'Near Theradi Metro'
    },
    sameAddress: true,
    loanAmount: 80000,
    balance: 40000,
    paymentCycle: 'Daily',
    noOfDays: 80,
    startDate: '2026-03-10',
    endDate: '2026-05-29',
    issueDate: '2026-03-08',
    status: 'Green',
    photo: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150',
    idProof: 'id_proof_karthik.pdf',
    addressProof: 'address_proof_karthik.pdf'
  },
  {
    id: 'C006',
    routeId: '2',
    routeName: 'Thiruvottiyur',
    name: 'Muthu Krishnan',
    contact: '9988776655',
    email: 'muthu@gmail.com',
    businessName: 'Muthu Provision Stores',
    businessAddress: {
      doorNo: '102',
      address1: 'Sannidhi Street',
      address2: 'Thiruvottiyur',
      city: 'Chennai',
      district: 'Chennai',
      state: 'Tamil Nadu',
      pincode: '600019',
      landmark: 'Vadivudai Amman Temple'
    },
    residenceAddress: {
      doorNo: '102',
      address1: 'Sannidhi Street',
      address2: 'Thiruvottiyur',
      city: 'Chennai',
      district: 'Chennai',
      state: 'Tamil Nadu',
      pincode: '600019',
      landmark: 'Vadivudai Amman Temple'
    },
    sameAddress: true,
    loanAmount: 150000,
    balance: 145000,
    paymentCycle: 'Monthly',
    noOfDays: 150,
    startDate: '2026-05-01',
    endDate: '2026-09-28',
    issueDate: '2026-04-28',
    status: 'Green',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    idProof: 'id_proof_muthu.pdf',
    addressProof: 'address_proof_muthu.pdf'
  },
  {
    id: 'C007',
    routeId: '2',
    routeName: 'Thiruvottiyur',
    name: 'Saraswathi S',
    contact: '8899001122',
    email: 'saras@gmail.com',
    businessName: 'Saras Flower Shop',
    businessAddress: {
      doorNo: '2',
      address1: 'Market Lane',
      address2: 'Thiruvottiyur',
      city: 'Chennai',
      district: 'Chennai',
      state: 'Tamil Nadu',
      pincode: '600019',
      landmark: 'Temple Gate'
    },
    residenceAddress: {
      doorNo: '15/3',
      address1: 'Raman Street',
      address2: 'Kaladipet',
      city: 'Chennai',
      district: 'Chennai',
      state: 'Tamil Nadu',
      pincode: '600019',
      landmark: 'Post Office'
    },
    sameAddress: false,
    loanAmount: 20000,
    balance: 5000,
    paymentCycle: 'Daily',
    noOfDays: 40,
    startDate: '2026-04-15',
    endDate: '2026-05-25',
    issueDate: '2026-04-12',
    status: 'Green',
    photo: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?w=150',
    idProof: 'id_proof_saras.pdf',
    addressProof: 'address_proof_saras.pdf'
  },
  {
    id: '420',
    routeId: '3',
    routeName: 'Kaladipet',
    name: 'Baskar',
    contact: '9589075670',
    email: 'ganesh@rediffmail.com',
    businessName: 'Powertools Shop',
    businessAddress: {
      doorNo: '47/24',
      address1: 'Periya Metttu Palayam Road',
      address2: 'Kaladipet, Thiruvottiyur',
      city: 'Chennai',
      district: 'Chennai',
      state: 'Tamil Nadu',
      pincode: '600019',
      landmark: 'Opp Rajiv Nagar 1st Street'
    },
    residenceAddress: {
      doorNo: '17/21',
      address1: 'VIP Nagar, R.M.Colony 8th Crosss',
      address2: 'Dindigul',
      city: 'Nellore',
      district: 'Nellore',
      state: 'Andhra Pradesh',
      pincode: '524001',
      landmark: 'Behind Nellore Central Busstand'
    },
    sameAddress: false,
    loanAmount: 100000,
    balance: 100000,
    paymentCycle: 'Daily',
    noOfDays: 100,
    startDate: '2026-05-01',
    endDate: '2026-08-10',
    issueDate: '2026-04-30',
    status: 'Red',
    photo: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150',
    idProof: 'id_proof_baskar.pdf',
    addressProof: 'address_proof_baskar.pdf'
  },
  {
    id: 'C009',
    routeId: '3',
    routeName: 'Kaladipet',
    name: 'Lakshmi R',
    contact: '8877553311',
    email: 'lakshmi@gmail.com',
    businessName: 'Lakshmi Vegetables',
    businessAddress: {
      doorNo: '11',
      address1: 'Bazaar Street',
      address2: 'Kaladipet',
      city: 'Chennai',
      district: 'Chennai',
      state: 'Tamil Nadu',
      pincode: '600019',
      landmark: 'Near Water Tank'
    },
    residenceAddress: {
      doorNo: '11',
      address1: 'Bazaar Street',
      address2: 'Kaladipet',
      city: 'Chennai',
      district: 'Chennai',
      state: 'Tamil Nadu',
      pincode: '600019',
      landmark: 'Near Water Tank'
    },
    sameAddress: true,
    loanAmount: 40000,
    balance: 8000,
    paymentCycle: 'Daily',
    noOfDays: 40,
    startDate: '2026-04-25',
    endDate: '2026-06-04',
    issueDate: '2026-04-22',
    status: 'Green',
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
    idProof: 'id_proof_lakshmi.pdf',
    addressProof: 'address_proof_lakshmi.pdf'
  },
  {
    id: 'C010',
    routeId: '3',
    routeName: 'Kaladipet',
    name: 'John Paul',
    contact: '9900887766',
    email: 'john@gmail.com',
    businessName: 'JP Bakery',
    businessAddress: {
      doorNo: '154',
      address1: 'High Road',
      address2: 'Kaladipet',
      city: 'Chennai',
      district: 'Chennai',
      state: 'Tamil Nadu',
      pincode: '600019',
      landmark: 'Near Metro Pillar 42'
    },
    residenceAddress: {
      doorNo: '154',
      address1: 'High Road',
      address2: 'Kaladipet',
      city: 'Chennai',
      district: 'Chennai',
      state: 'Tamil Nadu',
      pincode: '600019',
      landmark: 'Near Metro Pillar 42'
    },
    sameAddress: true,
    loanAmount: 100000,
    balance: 95000,
    paymentCycle: 'Daily',
    noOfDays: 100,
    startDate: '2026-05-10',
    endDate: '2026-08-18',
    issueDate: '2026-05-08',
    status: 'Green',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150',
    idProof: 'id_proof_john.pdf',
    addressProof: 'address_proof_john.pdf'
  }
];

const initialCollections = [
  { id: 'T001', clientId: 'C001', clientName: 'Ramesh Kumar', routeId: '1', routeName: 'Koyambedu', balanceBefore: 86000, amount: 1000, balanceAfter: 85000, paymentType: 'Regular', noOfDays: 1, date: '2026-05-24' },
  { id: 'T002', clientId: 'C002', clientName: 'Anjali Sharma', routeId: '1', routeName: 'Koyambedu', balanceBefore: 13000, amount: 1000, balanceAfter: 12000, paymentType: 'Regular', noOfDays: 1, date: '2026-05-24' },
  { id: 'T003', clientId: 'C005', clientName: 'Karthik Raja', routeId: '2', routeName: 'Thiruvottiyur', balanceBefore: 41000, amount: 1000, balanceAfter: 40000, paymentType: 'Regular', noOfDays: 1, date: '2026-05-24' },
  { id: 'T004', clientId: 'C007', clientName: 'Saraswathi S', routeId: '2', routeName: 'Thiruvottiyur', balanceBefore: 5500, amount: 500, balanceAfter: 5000, paymentType: 'Regular', noOfDays: 1, date: '2026-05-24' },
  { id: 'T005', clientId: '420', clientName: 'Baskar', routeId: '3', routeName: 'Kaladipet', balanceBefore: 100000, amount: 1000, balanceAfter: 99000, paymentType: 'Regular', noOfDays: 2, date: '2026-05-01' }
];

export const AppDataProvider = ({ children }) => {
  const { isBackendConnected } = useAuth();

  const [routes, setRoutes] = useState(() => {
    const saved = localStorage.getItem('mf_routes');
    return saved ? JSON.parse(saved) : initialRoutes;
  });

  const [clients, setClients] = useState(() => {
    const saved = localStorage.getItem('mf_clients');
    return saved ? JSON.parse(saved) : initialClients;
  });

  const [collections, setCollections] = useState(() => {
    const saved = localStorage.getItem('mf_collections');
    return saved ? JSON.parse(saved) : initialCollections;
  });

  // Persist locally in case backend is not used
  useEffect(() => {
    if (!isBackendConnected) {
      localStorage.setItem('mf_routes', JSON.stringify(routes));
    }
  }, [routes, isBackendConnected]);

  useEffect(() => {
    if (!isBackendConnected) {
      localStorage.setItem('mf_clients', JSON.stringify(clients));
    }
  }, [clients, isBackendConnected]);

  useEffect(() => {
    if (!isBackendConnected) {
      localStorage.setItem('mf_collections', JSON.stringify(collections));
    }
  }, [collections, isBackendConnected]);

  // Load from backend if connected
  useEffect(() => {
    if (isBackendConnected) {
      axios.get(`${API_BASE}/routes`)
        .then(res => setRoutes(res.data))
        .catch(err => console.error('Failed to sync routes with backend', err));
        
      axios.get(`${API_BASE}/clients`)
        .then(res => setClients(res.data))
        .catch(err => console.error('Failed to sync clients with backend', err));

      axios.get(`${API_BASE}/collections`)
        .then(res => {
          // backend returns long IDs, convert to string for mock interface equivalence
          const formatted = res.data.map(c => ({
            ...c,
            id: c.id ? `T${String(c.id).padStart(3, '0')}` : 'T000'
          }));
          setCollections(formatted);
        })
        .catch(err => console.error('Failed to sync collections with backend', err));
    }
  }, [isBackendConnected]);

  const addRoute = async (newRoute) => {
    if (isBackendConnected) {
      try {
        const response = await axios.post(`${API_BASE}/routes`, newRoute);
        setRoutes((prev) => [...prev, response.data]);
        return;
      } catch (err) {
        console.error('Failed to add route on backend, using local fallback', err);
      }
    }

    setRoutes((prev) => [...prev, newRoute]);
  };

  const addClient = async (newClient) => {
    if (isBackendConnected) {
      try {
        const response = await axios.post(`${API_BASE}/clients`, newClient);
        // Refresh routes since count changed
        const routesRes = await axios.get(`${API_BASE}/routes`);
        setRoutes(routesRes.data);
        setClients((prev) => [...prev, response.data]);
        return;
      } catch (err) {
        console.error('Failed to add client on backend, using local fallback', err);
      }
    }

    setClients((prev) => {
      const updated = [...prev, newClient];
      setRoutes((prevRoutes) =>
        prevRoutes.map((r) =>
          r.id === newClient.routeId ? { ...r, clientCount: r.clientCount + 1 } : r
        )
      );
      return updated;
    });
  };

  const addCollection = async (newColl) => {
    if (isBackendConnected) {
      try {
        // Map string ID to long representation or omit to let database generate
        const payload = { ...newColl, id: null };
        const response = await axios.post(`${API_BASE}/collections`, payload);
        
        // Reload collections & clients from API
        const collectionsRes = await axios.get(`${API_BASE}/collections`);
        const formatted = collectionsRes.data.map(c => ({
          ...c,
          id: c.id ? `T${String(c.id).padStart(3, '0')}` : 'T000'
        }));
        setCollections(formatted);

        const clientsRes = await axios.get(`${API_BASE}/clients`);
        setClients(clientsRes.data);
        return;
      } catch (err) {
        console.error('Failed to add collection on backend, using local fallback', err);
      }
    }

    setCollections((prev) => [newColl, ...prev]);
    setClients((prevClients) =>
      prevClients.map((c) =>
        c.id === newColl.clientId
          ? { ...c, balance: Math.max(0, c.balance - newColl.amount) }
          : c
      )
    );
  };

  const deleteClient = async (clientId) => {
    if (isBackendConnected) {
      try {
        await axios.delete(`${API_BASE}/clients/${clientId}`);
        // Reload all
        const routesRes = await axios.get(`${API_BASE}/routes`);
        setRoutes(routesRes.data);
        const clientsRes = await axios.get(`${API_BASE}/clients`);
        setClients(clientsRes.data);
        const collectionsRes = await axios.get(`${API_BASE}/collections`);
        const formatted = collectionsRes.data.map(c => ({
          ...c,
          id: c.id ? `T${String(c.id).padStart(3, '0')}` : 'T000'
        }));
        setCollections(formatted);
        return;
      } catch (err) {
        console.error('Failed to delete client on backend, using local fallback', err);
      }
    }

    const clientToDelete = clients.find((c) => c.id === clientId);
    if (!clientToDelete) return;

    setClients((prev) => prev.filter((c) => c.id !== clientId));
    setRoutes((prevRoutes) =>
      prevRoutes.map((r) =>
        r.id === clientToDelete.routeId ? { ...r, clientCount: Math.max(0, r.clientCount - 1) } : r
      )
    );
    setCollections((prev) => prev.filter((col) => col.clientId !== clientId));
  };

  return (
    <AppDataContext.Provider
      value={{
        routes,
        clients,
        collections,
        addRoute,
        addClient,
        addCollection,
        deleteClient
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
};

export const useAppData = () => useContext(AppDataContext);
