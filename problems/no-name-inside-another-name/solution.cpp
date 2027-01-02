#include <functional>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<string> names(n);
    for (string& name : names) cin >> name;
    vector<vector<int>> inside(n);
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (i != j && names[i].find(names[j]) != string::npos) inside[i].push_back(j);
        }
    }
    vector<int> partner(n, -1), visited;
    function<bool(int)> find_partner = [&](int name) {
        for (int other : inside[name]) {
            if (visited[other]) continue;
            visited[other] = 1;
            if (partner[other] == -1 || find_partner(partner[other])) {
                partner[other] = name;
                return true;
            }
        }
        return false;
    };
    int chains = n;
    for (int i = 0; i < n; i++) {
        visited.assign(n, 0);
        if (find_partner(i)) chains--;
    }
    cout << chains << "\n";
}
