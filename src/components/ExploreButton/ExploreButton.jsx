import React from 'react';
import styled from 'styled-components';

const ExploreButton = () => {
  return (
    <StyledWrapper>
      <button>
        Explore More
      </button>
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div`
  button {
    border-top: solid black 3px;
    font-size: 18px;
    color: black;
    font-family: inherit;
    font-weight: 800;
    cursor: pointer;
    padding: 5px;
    padding-left: 12px;
    padding-right: 12px;
    position: relative;
    background-color: oklch(92.4% 0.12 95.746);
    text-transform: uppercase;
    transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
    transition-duration: 400ms;
    transition-property: color;
  }

  button:focus,
  button:hover {
    color: black;
  }

  button:focus:after,
  button:hover:after {
    width: 100%;
    left: 0%;
  }

  button:after {
    content: "";
    pointer-events: none;
    bottom: -2px;
    left: 50%;
    position: absolute;
    width: 0%;
    height: 2.5px;
    background-color: black;
    transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
    transition-duration: 400ms;
    transition-property: width, left;
  }`;

export default ExploreButton;
