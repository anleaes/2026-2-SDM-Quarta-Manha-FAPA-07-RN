import { Ionicons } from '@expo/vector-icons';
import { createDrawerNavigator } from '@react-navigation/drawer';
import React from 'react';
import CustomDrawerContent from '../components/CustomDrawerContent';
import HomeScreen from '../screens/HomeScreen';
import LoginScreen from '../screens/LoginScreen';
import SalasScreen, { Sala } from '../screens/SalasScreen';
import CreateSalaScreen from '../screens/CreateSalaScreen';
import EditSalaScreen from '../screens/EditSalaScreen';
import TemasScreen, { Tema } from '../screens/TemasScreen';
import CreateTemaScreen from '../screens/CreateTemaScreen';
import EditTemaScreen from '../screens/EditTemaScreen';
import ClientesScreen, { Cliente } from '../screens/ClientesScreen';
import CreateClienteScreen from '../screens/CreateClienteScreen';
import EditClienteScreen from '../screens/EditClienteScreen';

export type DrawerParamList = {
  Login: undefined;
  Home: undefined;
  Salas: undefined;
  CreateSala: undefined;
  EditSala: { sala: Sala };
  Temas: undefined;
  CreateTema: undefined;
  EditTema: { tema: Tema };
  Clientes: undefined;
  CreateCliente: undefined;
  EditCliente: { cliente: Cliente };
};

const Drawer = createDrawerNavigator<DrawerParamList>();

const DrawerNavigator = () => {
  return (
    <Drawer.Navigator
      initialRouteName="Login"
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        drawerActiveTintColor: '#0E1426',
        drawerLabelStyle: { marginLeft: 0, fontSize: 16 },
        drawerStyle: { backgroundColor: '#fff', width: 250 },
        headerStyle: { backgroundColor: '#0E1426' },
        headerTintColor: '#fff',
      }}
    >
      <Drawer.Screen
        name="Login"
        component={LoginScreen}
        options={{
          drawerIcon: ({ color, size }) => <Ionicons name="log-in-outline" size={size} color={color} />,
          title: 'Login',
        }}
      />
      <Drawer.Screen
        name="Home"
        component={HomeScreen}
        options={{
          drawerIcon: ({ color, size }) => <Ionicons name="home-outline" size={size} color={color}  />,
          title: 'Início',
        }}
      />
      <Drawer.Screen
        name="Salas"
        component={SalasScreen}
        options={{
          drawerIcon: ({ color, size }) => <Ionicons name="key-outline" size={size} color={color} />,
          title: 'Salas',
        }}
      />
      <Drawer.Screen
        name="CreateSala"
        component={CreateSalaScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Nova sala' }}
      />
      <Drawer.Screen
        name="EditSala"
        component={EditSalaScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Editar sala' }}
      />
      <Drawer.Screen
        name="Temas"
        component={TemasScreen}
        options={{
          drawerIcon: ({ color, size }) => <Ionicons name="color-palette-outline" size={size} color={color} />,
          title: 'Temas',
        }}
      />
      <Drawer.Screen
        name="CreateTema"
        component={CreateTemaScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Novo tema' }}
      />
      <Drawer.Screen
        name="EditTema"
        component={EditTemaScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Editar tema' }}
      />
      <Drawer.Screen
        name="Clientes"
        component={ClientesScreen}
        options={{
          drawerIcon: ({ color, size }) => <Ionicons name="people-outline" size={size} color={color} />,
          title: 'Clientes',
        }}
      />
      <Drawer.Screen
        name="CreateCliente"
        component={CreateClienteScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Novo cliente' }}
      />
      <Drawer.Screen
        name="EditCliente"
        component={EditClienteScreen}
        options={{ drawerItemStyle: { display: 'none' }, title: 'Editar cliente' }}
      />
    </Drawer.Navigator>
  );
};

export default DrawerNavigator;
