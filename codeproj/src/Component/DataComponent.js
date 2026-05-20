import axios from "axios";
import React, { useEffect, useState } from "react";
import '../App.css'

const API_URL = "https://reqres.in/api/users?page=2";
const DataComponent = () => {
    const [listData, setListData] = useState([]);
    const [listDataLoading, setListDataLoading] = useState(true);
    const [listDataError, setListDataError] = useState('');
    const [filteredListData, setFilteredListData] = useState([]);
    const [searchText, setSearchText] = useState('');

    console.log('DataComponent loaded')

    useEffect(() => {
    // fetching data

     axios.get(API_URL)
     .then(resp => {

        console.log('resp is',resp)
        setListData(resp?.data?.data)
        setFilteredListData(resp?.data?.data)

     })
    .catch(error => {
      console.log("error is", error);
      setListDataError(listDataError)
    })
    .finally(()=> {
      // api call done 
      setListDataLoading(false);
    })
    }, [])




    if(listDataLoading) {
        return (<div> Please wait loading the details....</div>)
    }

    if(listDataError !== '') {
        return (<div> Something went wrong while loading the details....{listDataError}</div>)
    }

    console.log("listData is", listData);
    
    const searchData = () =>  {
        console.log('searchText is', searchText);
        if(searchText === '')  {
            setFilteredListData(listData);
        }  else {
            console.log("listData is", listData)
            const searchedData = listData?.filter(item => {
                console.log("item is", item);
                return (item?.first_name?.toLowerCase()?.includes(searchText.toLocaleLowerCase()))
            }
            );
            console.log("searchedData is", searchedData)
            setFilteredListData(searchedData);
        }
    }

    if(filteredListData?.length === 0) {
        return(<div>No Data found</div>)
    }
    return(
        <>
        <input type='text' placeholder="Seach with first name here" value={searchText} onChange={(event) => setSearchText(event.target.value)}/>
        <button  onClick={searchData}>Search List</button>
       <div className="container">
          {filteredListData?.map(data => {
            console.log('data', data);
            return(
                <div key={data?.id} className="rowContainer">
                <div className="rowItem"> {data?.id} </div>
                <div className="rowItem">{data?.avatar} </div>
                <div className="rowItem">{data?.email} </div>
                <div className="rowItem">{data?.first_name} </div>
                <div className="rowItem">{data?.last_name} </div>
                </div>              
            )
          })
          }
        </div>
        </>
      
    )
}

export default DataComponent;