import React from 'react';
import HomeBanner from '../../components/HomeBanner/HomeBanner';
import EndlessPossibilities from '../../components/EndlessPossibilities/EndlessPossibilities';
import BookTicket from '../../components/BookTicket/BookTicket';
import FinestCuisine from '../../components/FinestCuisine/FinestCuisine';
import ExperienceYouLike from '../../components/ExperienceYouLike/ExperienceYouLike';
import FindYourPlace from '../../components/FindYourPlace/FindYourPlace';

const Home = () => {
    return (
        <>
            <HomeBanner />
            <EndlessPossibilities />
            <BookTicket />
            <FinestCuisine />
            <ExperienceYouLike />
            <FindYourPlace />
        </>
    )
}

export default Home;