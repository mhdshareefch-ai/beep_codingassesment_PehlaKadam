from copy import deepcopy

import pytest

from jobfeed.feed import search


@pytest.fixture
def jobs():
    return [
        dict(id="a", company="Acme", title="Data Analyst", city=" bangalore ",
             experience="0-2 yrs", posted_on="2026-12-01"),
        dict(id="b", company="Beta", title="Data Engineer", city="PUNE",
             experience="1-3 years", posted_on="2027-01-02"),
        dict(id="c", company="Gamma", title="Senior Analyst", city="Bengaluru",
             experience="5+ years", posted_on="2027-01-03"),
        dict(id="d", company="Delta", title="Business Analyst", city="Pune",
             experience="Internship", posted_on="2026-11-30"),
        dict(id="e", company="Epsilon", title="Analyst", city="Pune",
             experience="", posted_on="2027-01-04"),
    ]


def test_default_search(jobs):
    results = search(jobs)
    assert [j["id"] for j in results] == ["b", "a", "d"]
    assert [j["city"] for j in results] == ["Pune", "Bengaluru", "Pune"]


@pytest.mark.parametrize("city", ["Pune", "pUnE", " \tPUNE "])
def test_city_filter(jobs, city):
    assert [j["id"] for j in search(jobs, city=city)] == ["b", "d"]


@pytest.mark.parametrize("city", ["Bangalore", " BANGALORE ", "bEnGaLuRu"])
def test_city_alias_filter(jobs, city):
    assert [j["id"] for j in search(jobs, city=city)] == ["a"]


@pytest.mark.parametrize("role", ["analyst", "ANALYST", "aNaLy"])
def test_role_substring_filter(jobs, role):
    assert [j["id"] for j in search(jobs, role_contains=role)] == ["a", "d"]


def test_combined_filters(jobs):
    assert [j["id"] for j in search(jobs, city="PUNE", role_contains="analyst")] == ["d"]


def test_include_experienced_and_unknown_experience(jobs):
    results = search(jobs, fresher_only=False)
    assert [j["id"] for j in results] == ["e", "c", "b", "a", "d"]
    assert results[3]["city"] == "Bengaluru"
    assert results[2]["city"] == "Pune"


def test_combined_filters_include_experienced(jobs):
    results = search(jobs, city="BANGALORE", role_contains="ANALYST", fresher_only=False)
    assert [j["id"] for j in results] == ["c", "a"]


@pytest.mark.parametrize("filters", [
    {"city": "Chennai"}, {"role_contains": "Doctor"},
    {"city": "Bangalore", "role_contains": "Engineer"}, {"city": " "},
])
def test_no_matches(jobs, filters):
    assert search(jobs, **filters) == []


@pytest.mark.parametrize("fresher_only", [True, False])
def test_empty_input(fresher_only):
    assert search([], fresher_only=fresher_only) == []


@pytest.mark.parametrize("fresher_only", [True, False])
def test_dedupe_keeps_first_before_sorting(jobs, fresher_only):
    duplicate = dict(jobs[0], id="duplicate", company=" ACME ", title="DATA ANALYST ",
                     city="BENGALURU", posted_on="2028-01-01", url="different-url")
    results = search([jobs[0], duplicate, jobs[1]], fresher_only=fresher_only)
    assert [j["id"] for j in results] == ["b", "a"]


def test_sorting_across_years_and_months(jobs):
    assert [j["posted_on"] for j in search(jobs)] == [
        "2027-01-02", "2026-12-01", "2026-11-30",
    ]


def test_equal_dates_preserve_order(jobs):
    jobs[1]["posted_on"] = jobs[0]["posted_on"]
    assert [j["id"] for j in search(jobs)] == ["a", "b", "d"]


@pytest.mark.parametrize("fresher_only", [True, False])
def test_input_preservation(jobs, fresher_only):
    before = deepcopy(jobs)
    results = search(jobs, fresher_only=fresher_only)
    assert jobs == before
    assert all(result is not original for result in results for original in jobs)
    results[0]["city"] = "Changed"
    assert jobs == before


def test_empty_role_matches_all_titles(jobs):
    assert search(jobs, role_contains="") == search(jobs)

def test_experience_boundaries_and_numeric_order():
    from jobfeed.feed import is_fresher, min_years

    assert min_years("10 or 2 years") == 2
    assert min_years("2 to 10 years") == 2
    assert min_years("   ") is None
    assert not is_fresher({"experience": "2-3 years"})
    assert is_fresher({"experience": "1-3 years"})
