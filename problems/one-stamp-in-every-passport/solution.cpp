#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> people(30);
    for (int i = 0; i < n; i++) {
        int stamps;
        cin >> stamps;
        for (int country = 0; country < 30; country++) people[country] += (stamps >> country) & 1;
    }
    cout << *max_element(people.begin(), people.end()) << "\n";
}
