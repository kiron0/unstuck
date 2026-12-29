#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n;
    cin >> n;
    cin.ignore();
    vector<vector<int>> cards(n), places;
    unordered_map<string, int> numbers;
    for (int card = 0; card < n; card++) {
        string line, contact;
        getline(cin, line);
        stringstream words(line);
        while (words >> contact) {
            auto [entry, added] = numbers.try_emplace(contact, places.size());
            if (added) places.push_back({});
            cards[card].push_back(entry->second);
            places[entry->second].push_back(card);
        }
    }

    vector<bool> seen(n), counted(places.size());
    int people = 0;
    size_t most = 0;
    for (int start = 0; start < n; start++) {
        if (seen[start]) continue;
        people++;
        size_t contacts = 0;
        vector<int> open = {start};
        seen[start] = true;
        while (!open.empty()) {
            int card = open.back();
            open.pop_back();
            for (int contact : cards[card]) {
                if (counted[contact]) continue;
                counted[contact] = true;
                contacts++;
                for (int other : places[contact]) {
                    if (seen[other]) continue;
                    seen[other] = true;
                    open.push_back(other);
                }
            }
        }
        most = max(most, contacts);
    }
    cout << people << ' ' << most << '\n';
}
