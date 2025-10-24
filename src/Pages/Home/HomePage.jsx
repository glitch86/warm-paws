import React from 'react';
import Hero from './Hero';
import Container from '../../Components/CardContainer/Container';
import Tips from './Tips';

const HomePage = () => {
    return (
        <div>
            <Hero></Hero>
            <Container></Container>
            <Tips></Tips>
        </div>
    );
};

export default HomePage;