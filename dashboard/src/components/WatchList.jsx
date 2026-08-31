import { useState } from "react";
import { watchlist } from "../../data/data";

import {
  BarChartOutlined,
  KeyboardArrowDown,
  KeyboardArrowUp,
  MoreHoriz,
} from "@mui/icons-material";

import Tooltip from "@mui/material/Tooltip";
import { Grow } from "@mui/material";

const WatchList = () => {
  return (
    <div className="bg-white">

      {/* Search */}
      <div className="p-2 border-bottom">
        <div className="d-flex align-items-center">

          <input
            type="text"
            placeholder="Search eg: infy, bse, nifty fut weekly, gold mcx..."
            className="form-control form-control-sm border-0 shadow-none"
          />

          <span className="text-muted small text-nowrap ms-2">
            {watchlist.length} / 50
          </span>

        </div>
      </div>

      {/* Stock List */}
      <ul className="list-group list-group-flush">

        {watchlist.map((stock, index) => (
          <WatchListItem
            stock={stock}
            key={index}
          />
        ))}

      </ul>

    </div>
  );
};


const WatchListItem = ({ stock }) => {

  const [showWatchListAction, setShowWatchListAction] =
    useState(false);

  const handleMouseEnter = () => {
    setShowWatchListAction(true);
  };

  const handleMouseLeave = () => {
    setShowWatchListAction(false);
  };

  return (
    <li
      className="list-group-item border-0 border-bottom px-4 py-3 position-relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >

      {/* Normal Stock Information */}
      <div className="d-flex align-items-center justify-content-between">

        {/* Stock Name */}
        <p
          className={`mb-0 small ${
            stock.isDown
              ? "text-danger"
              : "text-success"
          }`}
        >
          {stock.name}
        </p>

        {/* Stock Information */}
        <div
          className={`d-flex align-items-center gap-1 ${
            showWatchListAction ? "invisible" : ""
          }`}
        >
          <span className="text-secondary small">
            {stock.percent}
          </span>

          {stock.isDown ? (
            <KeyboardArrowDown
              className="text-danger"
              fontSize="small"
            />
          ) : (
            <KeyboardArrowUp
              className="text-success"
              fontSize="small"
            />
          )}

          <span className="text-secondary small ms-1">
            {stock.price}
          </span>
        </div>

      </div>


      {/* Hover Actions */}
      {showWatchListAction && (
        <WatchListAction uid={stock.name} />
      )}

    </li>
  );
};


const WatchListAction = ({ uid }) => {

  return (
    <div
      className="position-absolute top-50 end-0 translate-middle-y me-2 d-flex align-items-center gap-1"
    >

      {/* Buy */}
      <Tooltip
        title="Buy (B)"
        placement="top"
        arrow
        TransitionComponent={Grow}
      >
        <button
          className="btn btn-sm btn-primary px-3"
        >
          Buy
        </button>
      </Tooltip>


      {/* Sell */}
      <Tooltip
        title="Sell (S)"
        placement="top"
        arrow
        TransitionComponent={Grow}
      >
        <button
          className="btn btn-sm btn-danger px-3"
        >
          Sell
        </button>
      </Tooltip>


      {/* Analytics */}
      <Tooltip
        title="Analytics (A)"
        placement="top"
        arrow
        TransitionComponent={Grow}
      >
        <button
          className="btn btn-sm btn-light border d-flex align-items-center justify-content-center"
          style={{
            width: "34px",
            height: "32px",
          }}
        >
          <BarChartOutlined fontSize="small" />
        </button>
      </Tooltip>


      {/* More */}
      <Tooltip
        title="More"
        placement="top"
        arrow
        TransitionComponent={Grow}
      >
        <button
          className="btn btn-sm btn-light border d-flex align-items-center justify-content-center"
          style={{
            width: "34px",
            height: "32px",
          }}
        >
          <MoreHoriz fontSize="small" />
        </button>
      </Tooltip>

    </div>
  );
};


export default WatchList;