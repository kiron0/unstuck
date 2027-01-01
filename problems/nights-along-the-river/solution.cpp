#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    int n, least, most;
    string places;
    cin >> n >> least >> most >> places;
    vector<int> possible(n);
    possible[0] = 1;
    int near = 0, nights = 0;
    for (int i = 1; i < n; i++) {
        if (i >= least) near += possible[i - least];
        if (i > most) near -= possible[i - most - 1];
        if (near > 0 && places[i] == '.') {
            possible[i] = 1;
            nights++;
        }
    }
    cout << nights << "\n";
}
