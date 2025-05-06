import User1 from "../../assets/user-image/user1.jpg"
import User2 from "../../assets/user-image/user2.jpg"

export const users = [
    {
      id: 1,
      img:User1,
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      signingDate: '2023-05-15T14:30:00',
      subscribedDate: '2023-05-16T10:15:00',
      activeStatus: 'active',
      expiryDate: '2024-05-16T10:15:00',
      activeHours: "245 hrs"
    },
    {
      id: 2,
      img:User2,
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane.smith@example.com',
      signingDate: '2023-04-10T09:45:00',
      subscribedDate: '2023-04-11T15:20:00',
      activeStatus: 'expired',
      expiryDate: '2023-07-11T15:20:00',
      activeHours: "189 hrs"
    },
    {
      id: 3,
      img:User1,
      firstName: 'Robert',
      lastName: 'Johnson',
      email: 'robert.j@example.com',
      signingDate: '2023-06-20T11:10:00',
      subscribedDate: null,
      activeStatus: 'free',
      expiryDate: null,
      activeHours: "78 hrs"
    },
    {
      id: 4,
      img:User2,
      firstName: 'Emily',
      lastName: 'Williams',
      email: 'emily.w@example.com',
      signingDate: '2023-03-05T16:25:00',
      subscribedDate: '2023-03-06T08:30:00',
      activeStatus: 'active',
      expiryDate: '2024-03-06T08:30:00',
      activeHours: "412 hrs"
    },
    {
      id: 5,
      img:User2,
      firstName: 'Michael',
      lastName: 'Brown',
      email: 'michael.b@example.com',
      signingDate: '2023-07-01T13:15:00',
      subscribedDate: null,
      activeStatus: 'free',
      expiryDate: null,
      activeHours: "32 hrs"
    },
    {
      id: 6,
      img:User1,
      firstName: 'Sarah',
      lastName: 'Davis',
      email: 'sarah.d@example.com',
      signingDate: '2023-02-18T10:45:00',
      subscribedDate: '2023-02-19T09:10:00',
      activeStatus: 'expired',
      expiryDate: '2023-05-19T09:10:00',
      activeHours: "287 hrs"
    },
    {
      id: 7,
      img:User2,
      firstName: 'David',
      lastName: 'Miller',
      email: 'david.m@example.com',
      signingDate: '2023-08-10T14:20:00',
      subscribedDate: '2023-08-11T11:30:00',
      activeStatus: 'active',
      expiryDate: '2024-08-11T11:30:00',
      activeHours: "156 hrs"
    }
  ];