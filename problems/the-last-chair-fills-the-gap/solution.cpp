#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> chairs{0};
    map<int, size_t> places;
    while (n--) {
        int kind, value;
        cin >> kind >> value;
        if (kind == 1) {
            if (places.insert({value, chairs.size()}).second) chairs.push_back(value);
        } else if (kind == 2) {
            auto it = places.find(value);
            if (it == places.end()) continue;
            chairs[it->second] = chairs.back();
            places[chairs.back()] = it->second;
            places.erase(it);
            chairs.pop_back();
        } else {
            size_t chair = static_cast<size_t>(value);
            cout << (chair < chairs.size() ? chairs[chair] : 0) << '\n';
        }
    }
}
