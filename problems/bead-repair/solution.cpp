#include <bits/stdc++.h>
using namespace std;

int main() {
    int add, remove, swap;
    string old, wanted;
    cin >> add >> remove >> swap >> old >> wanted;

    vector<int> cost(wanted.size() + 1);
    for (size_t j = 0; j < cost.size(); j++) cost[j] = j * add;
    for (char bead : old) {
        vector<int> next = {cost[0] + remove};
        for (size_t j = 0; j < wanted.size(); j++) {
            int keep = cost[j] + (bead == wanted[j] ? 0 : swap);
            next.push_back(min({keep, cost[j + 1] + remove, next[j] + add}));
        }
        cost = next;
    }

    cout << cost.back() << '\n';
}
