import React from 'react';
import Hero from './Hero';
import Container from '../../Components/CardContainer/Container';
import Tips from './Tips';
import ExperVets from './ExperVets';

const HomePage = () => {
    return (
        <div>
            <Hero></Hero>
            <Container></Container>
            <Tips></Tips>
            <ExperVets></ExperVets>
        </div>
    );
};

export default HomePage;